import { readFileSync } from 'node:fs';
import { titles } from '../titles.js';
import { banners } from '../banners.js';

const slammerData = JSON.parse(readFileSync(new URL('../slammers.json', import.meta.url), 'utf8'));
const badgeData = JSON.parse(readFileSync(new URL('../badges.json', import.meta.url), 'utf8'));
const itemData = JSON.parse(readFileSync(new URL('../items.json', import.meta.url), 'utf8'));

export function createAccountController(container) {
  const { userService, localAuth, config } = container;

  return {
    async show(req, res, next) {
      try {
        const identities = await userService.listIdentities(req.session.userId);
        const unlockedBadges = await container.playerData.listBadges(req.session.userId);
        const ownedSlammers = await container.playerData.listSlammers(req.session.userId);
        const playerSlammers = slammerData.slammers
          .map((slammer) => ({
            ...slammer,
            unlocked: ownedSlammers.includes(slammer.name),
          }))
          .sort((a, b) => Number(b.unlocked) - Number(a.unlocked));
        res.render('auth/link', {
          title: 'Account',
          pageStylesheet: '/css/profile.css',
          titles,
          banners,
          items: itemData.items,
          slammers: playerSlammers,
          badges: badgeData.map((badge) => ({
            ...badge,
            unlocked: unlockedBadges.includes(badge.name),
          })),
          identities,
          features: config.features,
          error: req.query.error || null,
        });
      } catch (error) {
        next(error);
      }
    },

    async changePassword(req, res, next) {
      try {
        await localAuth.changePassword(
          req.session.userId,
          req.body.currentPassword,
          req.body.newPassword,
          req,
        );
        res.redirect('/account?updated=1');
      } catch (error) {
        next(error);
      }
    },

    async unlink(req, res, next) {
      try {
        let hasReauthenticated = Boolean(req.session.reauthAt) && Date.now() - req.session.reauthAt < 5 * 60 * 1000;
        if (req.body.currentPassword && localAuth) {
          await localAuth.reauthenticate(req.session.userId, req.body.currentPassword);
          req.session.reauthAt = Date.now();
          hasReauthenticated = true;
        }
        await userService.unlink({
          userId: req.session.userId,
          identityId: req.body.identityId,
          hasReauthenticated,
        }, req);
        res.redirect('/account');
      } catch (error) {
        if (error.expose) {
          res.redirect(`/account?error=${encodeURIComponent(error.message)}`);
          return;
        }
        next(error);
      }
    },
  };
}
