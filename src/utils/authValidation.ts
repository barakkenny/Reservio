import { z } from "zod";

export const registerSchemaValidation = z.object({
    username: z.string().min(4, "username must contain at least 2 characters").max(255),
    email: z.string().email("Please provide a valid email"),
    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .regex(/[A-Z]/, "Must contain an uppercase letter")
        .regex(/[a-z]/, "Must contain a lowercase letter")
        .regex(/[0-9]/, "Must contain a number")
});


export const loginSchema = z.object({
    email: z.string()
        .email("Please provide a valid email address"),

    password: z.string()
        .min(1, "Password is required")
});

export type LoginInput = z.infer<typeof loginSchema>