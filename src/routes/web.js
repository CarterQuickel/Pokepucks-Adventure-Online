import { Router } from 'express';
import { createWebController } from '#controllers/web-controller.js';
import { requireAuthentication } from '#middleware/auth.js';
import { validate } from '#middleware/validate.js';
import { teacherPlayerParamsSchema } from '#validators/teacher.js';
import { addBadgeSchema, addSlammerSchema } from '#validators/teacher.js';

export function createWebRouter(container) {
  const router = Router();
  const controller = createWebController(container);
  router.get('/', controller.home);
  router.get('/adventure', controller.adventure);
  router.get('/settings', requireAuthentication(), controller.settings);
  router.get('/teacher', requireAuthentication(), controller.teacher);
  router.get('/example', requireAuthentication(), controller.example);
  router.post(
    '/teacher/:userId/slammers',
    requireAuthentication(),
    validate(teacherPlayerParamsSchema, 'params'),
    validate(addSlammerSchema),
    controller.addSlammer,
  );
  router.post(
    '/teacher/:userId/badges',
    requireAuthentication(),
    validate(teacherPlayerParamsSchema, 'params'),
    validate(addBadgeSchema),
    controller.addBadge,
  );
  return router;
}