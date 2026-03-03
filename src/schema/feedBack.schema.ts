import { z } from "zod";


export const feedBackSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    feed_back_type: z.string().min(1, "Feed Back type is required"),
    message: z.string().min(1, "Message is required").max(1500, "Message must be at most 1500 characters"),
    feed_back_status: z.string().min(1, "Status is required"),


});

export type FeedBackSchema = z.infer<typeof feedBackSchema>;


export const feedBackStatusSchema = z.object({
    feed_back_status: z.string().min(1, "Status is required"),
    comment: z.string().min(1, "Comment is required")
})

export type FeedBackStatusSchema = z.infer<typeof feedBackStatusSchema>;