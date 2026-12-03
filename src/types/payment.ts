import { z } from "zod";

export const billingCycleSchema = z.enum(["monthly", "annual"], {
  error: "Veuillez sélectionner une fréquence de facturation valide.",
});

export const paymentMethodSchema = z.enum(["card", "bank_transfer"], {
  error: "Veuillez sélectionner un moyen de paiement.",
});

export const paymentStep1Schema = z.object({
  planId: z.string().trim().min(1, "Veuillez sélectionner une offre."),
  billingCycle: billingCycleSchema,
  paymentMethod: paymentMethodSchema,
});

export const cardNumberSchema = z
  .string()
  .trim()
  .refine((val) => /^\d{16}$/.test(val.replace(/\s+/g, "")), {
    error: "Le numéro de carte bancaire doit contenir 16 chiffres.",
  });

export const cardExpirySchema = z
  .string()
  .trim()
  .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format attendu : MM/AA.")
  .refine(
    (val) => {
      const [monthStr, yearStr] = val.split("/");
      const month = Number(monthStr);
      const year = 2000 + Number(yearStr);
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      return year > currentYear || (year === currentYear && month >= currentMonth);
    },
    { error: "La date d'expiration de la carte est dépassée." }
  );

export const cardCvcSchema = z
  .string()
  .trim()
  .regex(/^\d{3,4}$/, "Le code de sécurité (CVC) doit contenir 3 ou 4 chiffres.");

export const paymentStep2Schema = z.object({
  cardholderName: z
    .string()
    .trim()
    .min(2, "Le nom du titulaire de la carte est obligatoire.")
    .max(100, "Le nom du titulaire ne doit pas dépasser 100 caractères."),
  cardNumber: cardNumberSchema,
  expiryDate: cardExpirySchema,
  cvc: cardCvcSchema,
  billingAddress: z
    .string()
    .trim()
    .min(5, "L'adresse de facturation est obligatoire.")
    .max(200, "L'adresse ne doit pas dépasser 200 caractères."),
  city: z
    .string()
    .trim()
    .min(2, "La ville est obligatoire.")
    .max(100, "La ville ne doit pas dépasser 100 caractères."),
  postalCode: z
    .string()
    .trim()
    .min(3, "Le code postal est obligatoire.")
    .max(20, "Le code postal est invalide."),
  country: z
    .string()
    .trim()
    .min(2, "Le pays est obligatoire.")
    .max(100, "Le nom du pays est invalide."),
});

export type BillingCycle = z.infer<typeof billingCycleSchema>;
export type PaymentMethod = z.infer<typeof paymentMethodSchema>;
export type PaymentStep1Input = z.infer<typeof paymentStep1Schema>;
export type PaymentStep2Input = z.infer<typeof paymentStep2Schema>;
