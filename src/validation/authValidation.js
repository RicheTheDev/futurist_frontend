import { z } from "zod";

export const registerSchema = z
  .object({
    last_name: z.string().min(2, "Le nom est requis"),
    first_name: z.string().min(2, "Le prénom est requis"),
    email: z.string().email("Adresse email invalide"),
    password: z
      .string()
      .min(8, "Mot de passe trop court (min. 8 caractères)")
      .regex(/[0-9]/, "Doit contenir au moins un chiffre")
      .regex(/[a-zA-Z]/, "Doit contenir au moins une lettre"),
    password_confirmation: z.string(),
    terms: z.boolean().refine((val) => val === true, {
      message: "Vous devez accepter les conditions",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "Les mots de passe ne correspondent pas",
  });

export const loginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z
    .string()
    .min(8, "Mot de passe trop court (min. 8 caractères)")
    .regex(/[0-9]/, "Doit contenir au moins un chiffre")
    .regex(/[a-zA-Z]/, "Doit contenir au moins une lettre"),
});