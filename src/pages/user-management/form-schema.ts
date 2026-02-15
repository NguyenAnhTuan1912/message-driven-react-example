import { z } from "zod";

export const userFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be at most 100 characters" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  age: z
    .number()
    .int({ message: "Age must be an integer" })
    .min(18, { message: "Age must be equal to or greater than 18" })
    .max(120, { message: "Age must be less than or equal to 120" }),
  isActive: z.boolean(),
});

export type TUserFormValues = z.infer<typeof userFormSchema>;
