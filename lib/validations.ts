import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  company: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
