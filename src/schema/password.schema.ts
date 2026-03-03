import { z } from "zod";

// form zod validation schema for user registration
export const passwordSchema = z
    .object({
        // old_password: z.string().min(6, "Current password required"),

        old_password: z
            .string()
            .min(8, "Password  at least 8 characters long")
            .regex(/[A-Z]/, "Must include at least one uppercase letter")
            .regex(/[a-z]/, "Must include at least one lowercase letter")
            .regex(/[0-9]/, "Must include at least one digit")
            .regex(/[^A-Za-z0-9]/, "At least one special character"),
        
        new_password: z
            .string()
            .min(8, "Password  at least 8 characters long")
            .regex(/[A-Z]/, "Must include at least one uppercase letter")
            .regex(/[a-z]/, "Must include at least one lowercase letter")
            .regex(/[0-9]/, "Must include at least one digit")
            .regex(/[^A-Za-z0-9]/, "At least one special character"),
        confirm_password: z.string().min(8, "Passwords do not match with New Password"),
    })
    .refine((data) => data.new_password == data.confirm_password, {
        path: ["confirm_password"],
        message: "Passwords do not match with New Password",
    });

// generate form types from zod validation schema
export type PasswordSchema = z.infer<typeof passwordSchema>;
