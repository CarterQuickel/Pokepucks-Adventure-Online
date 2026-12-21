/**
 * User persistence. Keep SQL inside this module.
 */
export function createUserRepository(db) {
  const knex = db.knex;

  return {
    async create(user, trx = knex) {
      await trx('users').insert(user);
      await trx('player_data').insert({ user_id: user.id });
      return user;
    },
    async findById(id, trx = knex) {
      return trx('users').where({ id }).first();
    },
    async findByEmail(email, trx = knex) {
      if (!email) {
        return null;
      }
      return trx('users').whereRaw('lower(primary_email) = ?', [email.toLowerCase()]).first();
    },
    async update(id, patch, trx = knex) {
      await trx('users')
        .where({ id })
        .update({ ...patch, updated_at: trx.fn.now() });
    },
    async listUsersByDisplayName(trx = knex) {
      return trx('users').select('id', 'display_name').orderBy('display_name');
    },
  };
}

export function createIdentityRepository(db) {
  const knex = db.knex;
  return {
    async create(identity, trx = knex) {
      await trx('auth_identities').insert(identity);
      return identity;
    },
    async findByProviderSubject(provider, subject, trx = knex) {
      return trx('auth_identities').where({ provider, subject }).first();
    },
    async listByUser(userId, trx = knex) {
      return trx('auth_identities').where({ user_id: userId }).orderBy('created_at');
    },
    async deleteById(id, trx = knex) {
      await trx('auth_identities').where({ id }).delete();
    },
  };
}

export function createLocalCredentialRepository(db) {
  const knex = db.knex;
  return {
    async create(row, trx = knex) {
      await trx('local_credentials').insert(row);
    },
    async findByUsername(username, trx = knex) {
      return trx('local_credentials').whereRaw('lower(username) = ?', [username.toLowerCase()]).first();
    },
    async findByUserId(userId, trx = knex) {
      return trx('local_credentials').where({ user_id: userId }).first();
    },
    async update(userId, patch, trx = knex) {
      await trx('local_credentials').where({ user_id: userId }).update(patch);
    },
    async deleteByUserId(userId, trx = knex) {
      await trx('local_credentials').where({ user_id: userId }).delete();
    },
  };
}

export function createChallengeRepository(db) {
  const knex = db.knex;
  return {
    async create(row, trx = knex) {
      await trx('auth_challenges').insert(row);
    },
    async findByHash(tokenHash, trx = knex) {
      return trx('auth_challenges').where({ token_hash: tokenHash }).first();
    },
    async markUsed(id, trx = knex) {
      await trx('auth_challenges').where({ id }).update({ used_at: trx.fn.now() });
    },
    async deleteExpired(now, trx = knex) {
      return trx('auth_challenges').where('expires_at', '<', now).delete();
    },
  };
}

export function createTokenRepository(db) {
  const knex = db.knex;
  return {
    async upsert(row, trx = knex) {
      const existing = await trx('provider_tokens').where({ identity_id: row.identity_id }).first();
      if (existing) {
        await trx('provider_tokens').where({ identity_id: row.identity_id }).update(row);
        return;
      }
      await trx('provider_tokens').insert(row);
    },
    async findByIdentity(identityId, trx = knex) {
      return trx('provider_tokens').where({ identity_id: identityId }).first();
    },
    async deleteByIdentity(identityId, trx = knex) {
      await trx('provider_tokens').where({ identity_id: identityId }).delete();
    },
  };
}

export function createRbacRepository(db) {
  const knex = db.knex;
  return {
    async findRoleByName(name, trx = knex) {
      return trx('roles').where({ name }).first();
    },
    async assignRole(userId, roleId, trx = knex) {
      await trx('user_roles').insert({ user_id: userId, role_id: roleId }).onConflict(['user_id', 'role_id']).ignore();
    },
    async listRolesForUser(userId, trx = knex) {
      return trx('roles')
        .join('user_roles', 'roles.id', 'user_roles.role_id')
        .where('user_roles.user_id', userId)
        .select('roles.*');
    },
    async listPermissionsForUser(userId, trx = knex) {
      return trx('permissions')
        .join('role_permissions', 'permissions.id', 'role_permissions.permission_id')
        .join('user_roles', 'role_permissions.role_id', 'user_roles.role_id')
        .where('user_roles.user_id', userId)
        .distinct('permissions.name');
    },
  };
}

export function createAuditRepository(db) {
  const knex = db.knex;
  return {
    async write(row) {
      await knex('audit_events').insert(row);
    },
  };
}

export function createSlammerRepository(db) {
  const knex = db.knex;

  async function addSlammer(trx, userId, slammerName) {
    const player = await trx('player_data')
      .where({ user_id: userId })
      .forUpdate()
      .first();

    if (!player) {
      throw new Error(`Missing player_data row for user ${userId}`);
    }

    let slammers;
    try {
      slammers = JSON.parse(player.slammers);
    } catch (error) {
      throw new Error(`Invalid slammers JSON for user ${userId}`, { cause: error });
    }

    if (!Array.isArray(slammers) || !slammers.every((name) => typeof name === 'string')) {
      throw new Error(`Expected slammers to be an array of strings for user ${userId}`);
    }

    if (!slammers.includes(slammerName)) {
      slammers.push(slammerName);
      await trx('player_data')
        .where({ user_id: userId })
        .update({ slammers: JSON.stringify(slammers) });
    }
  }

  return {
    async insertSlammer(userId, slammerName, trx) {
      if (trx) return addSlammer(trx, userId, slammerName);
      return knex.transaction((transaction) => addSlammer(transaction, userId, slammerName));
    },
  };
}

function parsePlayerNames(value, column, userId) {
  let names;
  try {
    names = JSON.parse(value);
  } catch (error) {
    throw new Error(`Invalid ${column} JSON for user ${userId}`, { cause: error });
  }

  if (!Array.isArray(names) || !names.every((name) => typeof name === 'string')) {
    throw new Error(`Expected ${column} to be an array of strings for user ${userId}`);
  }

  return [...new Set(names)];
}

export function createPlayerDataRepository(db) {
  const knex = db.knex;

  async function addBadge(trx, userId, badgeName) {
    const player = await trx('player_data')
      .where({ user_id: userId })
      .forUpdate()
      .first();

    if (!player) throw new Error(`Missing player_data row for user ${userId}`);

    const badges = parsePlayerNames(player.badges, 'badges', userId);
    if (!badges.includes(badgeName)) {
      badges.push(badgeName);
      await trx('player_data')
        .where({ user_id: userId })
        .update({ badges: JSON.stringify(badges) });
    }
  }

  return {
    async listBadges(userId, trx = knex) {
      const player = await trx('player_data')
        .select('badges')
        .where({ user_id: userId })
        .first();

      if (!player) throw new Error(`Missing player_data row for user ${userId}`);
      return parsePlayerNames(player.badges, 'badges', userId);
    },

    async addBadge(userId, badgeName, trx) {
      if (trx) return addBadge(trx, userId, badgeName);
      return knex.transaction((transaction) => addBadge(transaction, userId, badgeName));
    },

    async listSlammers(userId, trx = knex) {
      const player = await trx('player_data')
        .select('slammers')
        .where({ user_id: userId })
        .first();

      if (!player) throw new Error(`Missing player_data row for user ${userId}`);
      return parsePlayerNames(player.slammers, 'slammers', userId);
    },
  };
}