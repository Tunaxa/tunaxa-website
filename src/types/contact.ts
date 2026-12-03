import { z } from "zod";
import { emailSchema } from "./auth";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom complet doit contenir au moins 2 caractères.")
    .max(100, "Le nom complet ne doit pas dépasser 100 caractères."),
  email: emailSchema,
  company: z
    .string()
    .trim()
    .max(120, "Le nom de l'entreprise ne doit pas dépasser 120 caractères.")
    .optional(),
  subject: z
    .string()
    .trim()
    .min(3, "L'objet doit contenir au moins 3 caractères.")
    .max(150, "L'objet ne doit pas dépasser 150 caractères."),
  message: z
    .string()
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(2000, "Le message ne doit pas dépasser 2 000 caractères."),
});

export type ContactInput = z.infer<typeof contactSchema>;
