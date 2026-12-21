import { z } from 'zod';

export const teacherPlayerParamsSchema = z.object({
    userId: z.uuid(),
});

export const addSlammerSchema = z.object({
    slammerName: z.string().trim().min(1).max(64),
    _csrf: z.string().optional(),
});

export const addBadgeSchema = z.object({
    badgeName: z.string().trim().min(1).max(64),
    _csrf: z.string().optional(),
});