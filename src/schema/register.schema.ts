import { z } from "zod";

export const registerSchema = z.object({
  // user_name: z.string().min(1, " Name is required"),
  email: z.string().email("Invalid email format"),
  // password_hash: z.string()
  //   .min(8, "Password must be at least 8 characters long")
  //   .refine((password) => /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])/.test(password), {
  //     message: "Password must include uppercase, lowercase, number, and special character",
  //   }),
  phone_number: z.string().min(10, "Phone number must be at least 10 digits"),
  is_active: z.boolean().default(true),
  role_id: z.number().default(2),
  first_name: z.string().min(1, " First Name is required"),
  last_name: z.string().min(1, "Last Name is required"),
  address: z.string().min(1, " address is required"),
  pincode: z.string().min(1, " Pincode is required"),

  city_id: z.string().min(1, " City is required"),
  state_id: z.string().min(1, " State is required"),
  country_id: z.string().min(1, " Country is required"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
