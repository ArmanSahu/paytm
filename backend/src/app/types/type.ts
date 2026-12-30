import { z } from 'zod';



export const signupSchema = z.object({
    email: z.email(),
    firstName: z.string().min(3,"FirstName should be of length 3").max(50, "FirstName cannot exceed 50 characters"),
    lastName: z.string().min(3,"lastName should be of length 3").max(50, "lastName cannot exceed 50 characters"),
    password: z.string().regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,64}$/,
    "Password must be 8–64 characters with uppercase, lowercase, a number, and a special character"
  )
});

export const signinSchema = signupSchema.pick({
    email: true,
    password: true
});