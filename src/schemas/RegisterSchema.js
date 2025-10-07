import { z } from 'zod';

export const RegisterSchema = z.object({
  fullName: z.string()
    .min(3, { message: "Full Name must be at least 3 characters long." }),
    
  email: z.string()
    .min(1, { message: "Email is required." })
    .email({ message: "Invalid email format." }),

  mobile: z.string()
    .min(1, { message: "Mobile Number is required." })
    .regex(/^09\d{9}$/, { message: "Invalid mobile number format (e.g., 09xxxxxxxxx)." }),

  password: z.string()
    .min(6, { message: "Password must be at least 6 characters." }),

  confirmPassword: z.string()
    .min(1, { message: "Password confirmation is required." }),
})
.refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"], 
});