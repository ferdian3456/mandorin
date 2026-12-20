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

export type Role = 'owner' | 'foreman';

export type SelecRoleResponse = {
    userId: string;
    fullname: string;
    email: string;
    settings: JSON;
    createdAt: string;
    updatedAt: string;
    accessToken: string;
    accessTokenExpiresIn: number;
    refreshToken: string;
    refreshTokenExpiresIn: number;
    tokenType: string;
};

export function selectRole(sessionId: string, role: Role) {
    return request<SelecRoleResponse>('/auth/signup/select-role', {
        method: 'POST',
        body: { sessionId, role },
    });
}
