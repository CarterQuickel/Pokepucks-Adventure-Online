function parseNameArray(value, column, userId) {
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

async function insertInBatches(knex, tableName, rows) {
    for (let i = 0; i < rows.length; i += 100) {
        await knex(tableName).insert(rows.slice(i, i + 100));
    }
}

/**
 * @param {import('knex').Knex} knex
 */
export async function up(knex) {
    await knex.schema.createTable('player_data', (table) => {
        table
            .string('user_id', 36)
            .primary()
            .references('id')
            .inTable('users')
            .onDelete('CASCADE');
        table.text('slammers').notNullable().defaultTo('[]');
        table.text('badges').notNullable().defaultTo('[]');
        table.integer('credit').notNullable().defaultTo(0);
        table.integer('wins').notNullable().defaultTo(0);
        table.integer('losses').notNullable().defaultTo(0);
    });

    const users = await knex('users').select('id');
    const slammersByUser = new Map(users.map(({ id }) => [id, []]));
    const badgesByUser = new Map(users.map(({ id }) => [id, []]));

    const slammerRows = await knex('slammers').select('user_id', 'slammer_name');
    for (const { user_id: userId, slammer_name: name } of slammerRows) {
        const names = slammersByUser.get(userId);
        if (!names) throw new Error(`Slammer row references unknown user ${userId}`);
        names.push(name);
    }

    const badgeRows = await knex('badges').select('user_id', 'badge_name');
    for (const { user_id: userId, badge_name: name } of badgeRows) {
        const names = badgesByUser.get(userId);
        if (!names) throw new Error(`Badge row references unknown user ${userId}`);
        names.push(name);
    }

    const playerRows = users.map(({ id }) => ({
        user_id: id,
        slammers: JSON.stringify(slammersByUser.get(id)),
        badges: JSON.stringify(badgesByUser.get(id)),
    }));

    await insertInBatches(knex, 'player_data', playerRows);

    await knex.schema.dropTable('badges');
    await knex.schema.dropTable('slammers');
}

/**
 * @param {import('knex').Knex} knex
 */
export async function down(knex) {
    await knex.schema.createTable('slammers', (table) => {
        table.string('user_id', 36).notNullable().references('id').inTable('users').onDelete('CASCADE');
        table.string('slammer_name', 64).notNullable();
        table.primary(['user_id', 'slammer_name']);
    });

    await knex.schema.createTable('badges', (table) => {
        table.string('user_id', 36).notNullable().references('id').inTable('users').onDelete('CASCADE');
        table.string('badge_name', 64).notNullable();
        table.primary(['user_id', 'badge_name']);
    });

    const players = await knex('player_data').select('user_id', 'slammers', 'badges');
    const slammerRows = [];
    const badgeRows = [];

    for (const player of players) {
        for (const name of parseNameArray(player.slammers, 'slammers', player.user_id)) {
            slammerRows.push({ user_id: player.user_id, slammer_name: name });
        }
        for (const name of parseNameArray(player.badges, 'badges', player.user_id)) {
            badgeRows.push({ user_id: player.user_id, badge_name: name });
        }
    }

    await insertInBatches(knex, 'slammers', slammerRows);
    await insertInBatches(knex, 'badges', badgeRows);
    await knex.schema.dropTable('player_data');
}