import { Path } from 'react-native-svg';

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export type FieldError = {
    field: string;
    code: string;
    params?: Record<string, unknown>;
};

export class ApiError extends Error {
    status: number;
    requestId?: string;
    errors: FieldError[];

    constructor(
        status: number,
        message: string,
        requestId?: string,
        errors: FieldError[] = [],
    ) {
        super(message);
        this.status = status;
        this.requestId = requestId;
        this.errors = errors;
    }

    // untuk ambil code error yang cuman 1 field misal 'otp': "expired" tanpa ada param
    codeFor(field: string): string | undefined {
        return this.errors.find((e) => e.field === field)?.code;
    }
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type RequestOptions = {
    method?: Method;
    body?: unknown;
    token?: string | null;
};

export async function request<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const { method = 'GET', body, token } = options;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    let res: Response;
    try {
        res = await fetch(`${BASE_URL}${path}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: body ? JSON.stringify(body) : undefined,
            signal: controller.signal,
        });
    } catch {
        throw new ApiError(0, 'NETWORK_ERROR');
    } finally {
        clearTimeout(timeout);
    }

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new ApiError(
            res.status,
            data?.message ?? 'Unknown error',
            data?.requestId,
            data?.errors ?? [],
        );
    }

    return data as T;
}
