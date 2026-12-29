import { z } from 'zod';

export const ChoiceValueSchema = z.enum(['yes', 'no']);

export type ChoiceValue = z.infer<typeof ChoiceValueSchema>;
