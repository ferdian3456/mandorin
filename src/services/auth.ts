import { request } from '@/lib/api';

export type SignInResponse = {
    accessToken: string;
    accessTokenExpiresIn: number;
    refreshToken: string;
    refreshTokenExpiresIn: number;
    tokenType: string;
};

export function signIn(email: string, password: string) {
    return request<SignInResponse>('/auth/signin', {
        method: 'POST',
        body: { email, password },
    });
}

export function startSignup(fullname: string, email: string, password: string) {
    return request<{ sessionId: string; otpExpiresAt: number }>(
        '/auth/signup/start',
        {
            method: 'POST',
            body: { fullname, email, password },
        },
    );
}

export function verifyOtp(
    sessionId: string,
    otp: string,
    type: 'register' | 'forgot_password',
) {
    return request<{ nextStep: string }>('/auth/signup/verify-otp', {
        method: 'POST',
        body: { sessionId, otp, type },
    });
}
