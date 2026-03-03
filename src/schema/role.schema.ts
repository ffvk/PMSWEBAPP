import { z } from "zod";

export const roleSchema = z.object({
    role_name: z.string().min(1, " Name is required"),
    is_active: z.boolean().default(true)

});

export type RoleSchema = z.infer<typeof roleSchema>;