import { z } from "zod";
import { procedureSlugs } from "../procedures";

export const contactMethods = ["phone", "whatsapp", "telegram", "email"] as const;
export const procedureOptions = [...procedureSlugs, "other"] as const;

/**
 * Error messages are translation keys under `form.errors` so the same schema
 * validates on the client (localized) and on the server.
 */
export const consultationSchema = z
  .object({
    name: z.string().trim().min(2, "nameRequired").max(100, "nameTooLong"),
    phone: z
      .string()
      .trim()
      .min(1, "phoneRequired")
      .regex(/^\+?[\d\s()-]{7,20}$/, "phoneInvalid"),
    email: z.string().trim().max(160, "emailInvalid"),
    procedure: z.enum(procedureOptions, "procedureRequired"),
    contactMethod: z.enum(contactMethods, "contactMethodRequired"),
    message: z.string().trim().max(2000, "messageTooLong"),
    // Honeypot: real visitors never see or fill this field.
    company: z.string().max(0),
  })
  .superRefine((data, ctx) => {
    if (data.contactMethod === "email") {
      if (!data.email) {
        ctx.addIssue({ code: "custom", path: ["email"], message: "emailRequired" });
      } else if (!z.email().safeParse(data.email).success) {
        ctx.addIssue({ code: "custom", path: ["email"], message: "emailInvalid" });
      }
    } else if (data.email && !z.email().safeParse(data.email).success) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "emailInvalid" });
    }
  });

export type ConsultationInput = z.infer<typeof consultationSchema>;

export const consultationErrorKeys = [
  "nameRequired",
  "nameTooLong",
  "phoneRequired",
  "phoneInvalid",
  "emailRequired",
  "emailInvalid",
  "procedureRequired",
  "contactMethodRequired",
  "messageTooLong",
] as const;
export type ConsultationErrorKey = (typeof consultationErrorKeys)[number];
