import { z } from "zod";

export const userSchema = z.object({
  // user_name: z.string().min(1, " Name is required"),
  email: z.string().email("Invalid email format"),
  password_hash: z.string().optional(),
  phone_number: z.string().min(10, "Phone number must be at least 10 digits"),
  is_active: z.boolean().default(true),
  // role_id: z.number().min(1, "Role required"),


  role_id: z.preprocess(
    (val) => {
      if (val === "" || val === null) return null; // Treat empty string or null as null
      return Number(val); // Convert any other value to a number
    },
    z
      .number({ required_error: "Role required" })
      .min(1, "Role required")
      .nullable()
      .refine((val) => val != null, { message: "Role required" })
  ),

  first_name: z.string().min(1, "First Name is required"),
  last_name: z.string().min(1, "Last Name is required"),
  address: z.string().min(1, "address is required"),
  pincode: z.string().min(1, "Pincode is required"),

  // city_id: z.number().min(1, "City required"),
  // state_id: z.number().min(1, "State required"),
  // country_id: z.number().min(1, "Country required"),

  city_id: z.string({ required_error: "City required" }).min(1, "City required"),
  state_id: z.string({ required_error: "State required" }).min(1, "State required"),
  country_id: z.string({ required_error: "Country required" }).min(1, "Country required"),
  // city_id: z
  //   .number({ required_error: "City required" })
  //   .min(1, "City required")
  //   .nullable()
  //   .refine((val) => val != null, { message: "City required" }),
  // state_id: z
  //   .number({ required_error: "State required" })
  //   .min(1, "State required")
  //   .nullable()
  //   .refine((val) => val != null, { message: "State required" }),
  // country_id: z
  //   .number({ required_error: "Country required" })
  //   .min(1, "Country required")
  //   .nullable()
  //   .refine((val) => val != null, { message: "Country required" }),
});

export type UserSchema = z.infer<typeof userSchema>;

export const assignFreetrailSchema = z.object({
  trial_period_days: z.number().min(1, "Trial day is require")
});

export type AssignFreeTrailSchema = z.infer<typeof assignFreetrailSchema>;

