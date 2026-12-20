import { z } from 'zod';
import { msg } from '@/lib/errorMessages';

const email = z
    .string()
    .trim()
    .toLowerCase()
    .min(1, msg('email', 'REQUIRED'))
    .min(10, msg('email', 'TOO_SHORT', { min: 10 }))
    .max(255, msg('email', 'TOO_LONG', { max: 255 }))
    .email(msg('email', 'INVALID_FORMAT'));

const password = z
    .string()
    .min(1, msg('password', 'REQUIRED'))
    .min(5, msg('password', 'TOO_SHORT', { min: 5 }))
    .max(20, msg('password', 'TOO_LONG', { max: 20 }));

export const signInSchema = z.object({ email, password });
export type SignInForm = z.infer<typeof signInSchema>;

export const signUpSchema = z.object({
    fullname: z
        .string()
        .trim()
        .min(1, msg('fullname', 'REQUIRED'))
        .min(10, msg('fullname', 'TOO_SHORT', { min: 10 }))
        .max(255, msg('fullname', 'TOO_LONG', { max: 255 })),
    email,
    password,
});
export type SignUpForm = z.infer<typeof signUpSchema>;

export const otpSchema = z.object({
    otp: z
        .string()
        .min(1, msg('otp', 'REQUIRED'))
        .length(6, msg('otp', 'INVALID_LENGTH', { length: 6 })),
});
export type OtpForm = z.infer<typeof otpSchema>;

export const selectRoleSchema = z.object({
    role: z.enum(['owner', 'foreman']),
});
export type SelectRoleForm = z.infer<typeof selectRoleSchema>;
