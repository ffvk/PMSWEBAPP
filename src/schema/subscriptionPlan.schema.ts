import { z } from "zod";

export const subscriptionPlanSchema = z.object({
    // subscription_plan_id: z.string().min(1, "Name is required"),
    subscription_plan_name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    price: z.coerce
        .number({
            required_error: "Price is required",
            invalid_type_error: "Price must be a number",
        })
        .min(0, "Price must be 0 or greater"),
    currency: z.string().min(1, "Currency is required"),
    billing_cycle: z.string().min(1, "Subscription Plan  required"),
    imageProcessingLimit: z.coerce
        .number({
            required_error: "Limit is required",
            invalid_type_error: "Limit must be a number",
        })
        .min(1, "Image Processing Limit must be at least 1"),
    is_active: z.boolean().default(true)

});

export type SubscriptionPlanSchema = z.infer<typeof subscriptionPlanSchema>;