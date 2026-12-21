import { readFileSync } from 'node:fs';
import { ValidationError } from '#errors';

const slammerData = JSON.parse(readFileSync(new URL('../slammers.json', import.meta.url), 'utf8'));
const itemData = JSON.parse(readFileSync(new URL('../items.json', import.meta.url), 'utf8'));

export function createWebController(container) {
  return {
    home(req, res) {
      if (req.currentUser) {
        res.redirect('/adventure');
        return;
      }

      res.render('pages/home', {
        title: 'Home',
        features: container.config.features,
        pageStylesheet: '/css/home.css',
      });
    },
    adventure(req, res) {
      res.render('pages/adventure', {
        title: 'Adventure',
        pageStylesheet: '/css/profile.css',
        items: itemData.items,
        slammers: [...slammerData.slammers].sort((a, b) => Number(b.unlocked) - Number(a.unlocked)),
        features: container.config.features,
      });
    },
    pokedex(req, res) {
      res.render('pages/pokedex', {
        title: 'Pokédex',
        pageStylesheet: '/css/pokedex.css',
        slammers: [...slammerData.slammers].sort((a, b) => a.id - b.id),
        features: container.config.features,
      });
    },
    settings(req, res) {
      res.render('pages/settings', { title: 'Settings' });
    },
    example(req, res) {
      res.render('pages/example', {
        title: 'Example',
        socketEnabled: container.config.features.socketIo,
      });
    },
    async teacher(req, res) {
      const players = await container.users.listUsersByDisplayName();
      res.render('pages/teacher', {
        title: 'Teacher',
        socketEnabled: container.config.features.socketIo,
        features: container.config.features,
        players,
        slammers: slammerData.slammers,
      });
    },
    async addSlammer(req, res) {
      const { slammerName } = req.body;
      const { userId } = req.params;

      const isKnownSlammer = slammerData.slammers.some((slammer) => slammer.name === slammerName,);
      if (!isKnownSlammer) {
        throw new ValidationError(`Unknown slammer`);
      }
      
      await container.slammers.insertSlammer(userId, slammerName);
      res.redirect('/teacher');
    },
  };
}
