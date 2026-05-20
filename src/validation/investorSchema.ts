import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createInvestorSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(200, "Full name must be at most 200 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("A valid email address is required")
    .max(320, "Email must be at most 320 characters"),
  dateOfBirth: z
    .string()
    .regex(isoDateRegex, "Date of birth must be YYYY-MM-DD")
    .refine((value) => {
      const dob = new Date(`${value}T00:00:00.000Z`);
      if (Number.isNaN(dob.getTime())) {
        return false;
      }
      const today = new Date();
      const age =
        today.getUTCFullYear() -
        dob.getUTCFullYear() -
        (today < new Date(Date.UTC(today.getUTCFullYear(), dob.getUTCMonth(), dob.getUTCDate()))
          ? 1
          : 0);
      return age >= 18 && age <= 120;
    }, "Investor must be between 18 and 120 years old"),
  country: z
    .string()
    .trim()
    .min(2, "Country must be at least 2 characters")
    .max(100, "Country must be at most 100 characters"),
});

export type CreateInvestorInput = z.infer<typeof createInvestorSchema>;
