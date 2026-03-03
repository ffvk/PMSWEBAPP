import { z } from "zod";

export const profileSchema = z.object({
    first_name: z.string().min(1, "First Name is required"),
    last_name: z.string().min(1, "Last Name is required"),
    email: z.string().email("Invalid email address"),
    phone_number: z
        .string()
        .min(10, "Phone number must be at least 10 digits")
        .max(15, "Phone number must be at most 10 digits")
        .optional(),
    address: z.string().optional(),
    pincode: z
        .string()
        .min(6, "Pincode must be at least 6 characters")
        .max(10, "Pincode must be at most 10 characters")
        .optional(),

    role_id: z.number(),
    country_id: z.string(),
    state_id: z.string(),
    city_id: z.string(),
    is_active: z.boolean().default(true)

});

export type ProfileSchema = z.infer<typeof profileSchema>;
