import { FieldError } from '@/lib/api';

type Params = FieldError['params'];

const LABELS: Record<string, string> = {
    fullname: 'Nama lengkap',
    email: 'Email',
    password: 'Password',
    otp: 'Kode OTP',
    sessionId: 'Sesi',
    type: 'Jenis verifikasi',
    role: 'Peran',
    authorization: 'Akses',
};

const TEMPLATES: Record<string, (label: string, p?: Params) => string> = {
    REQUIRED: (l) => `${l} wajib diisi`,
    TOO_SHORT: (l, p) => `${l} minimal ${p?.min} karakter`,
    TOO_LONG: (l, p) => `${l} maksimal ${p?.max} karakter`,
    TOO_SMALL: (l, p) => `${l} minimal ${p?.min}`,
    TOO_LARGE: (l, p) => `${l} maksimal ${p?.max}`,
    INVALID_LENGTH: (l, p) => `${l} harus ${p?.length} karakter`,
    INVALID_FORMAT: (l) => `Format ${l.toLowerCase()} tidak valid`,
    INVALID_VALUE: (l) => `${l} tidak valid`,
    TOKEN_INVALID: () => 'Sesi login kamu berakhir, silakan masuk lagi',
    ALREADY_EXISTS: (l) => `${l} sudah terdaftar`,
    EXPIRED: (l) => `${l} sudah kedaluwarsa`,
    INVALID_STEP: () => 'Langkah tidak sesuai, silakan ulangi dari awal',
    NOT_FOUND: (l) => `${l} tidak ditemukan`,
    NOT_MATCH: (l) => `${l} tidak cocok`,
};

const CUSTOM: Record<string, string> = {
    'email.ALREADY_EXISTS': 'Email ini sudah terdaftar. Silakan masuk.',
    'email.NOT_FOUND': 'Email belum terdaftar',
    'password.NOT_MATCH': 'Password salah',
    'otp.EXPIRED': 'Kode OTP sudah kedaluwarsa, kirim ulang kode',
    'otp.NOT_MATCH': 'Kode OTP salah',
    'otp.INVALID_LENGTH': 'Kode OTP harus 6 digit',
    'sessionId.NOT_FOUND': 'Sesi verifikasi habis, silakan mulai lagi',
    'sessionId.INVALID_FORMAT':
        'Sesi verifikasi tidak valid, silakan mulai lagi',
    'sessionId.REQUIRED': 'Sesi verifikasi tidak ditemukan, silakan mulai lagi',
    'sessionId.INVALID_STEP':
        'Langkah verifikasi tidak sesuai, silakan mulai lagi',
};

export function messageFor(err: FieldError): string {
    const label = LABELS[err.field] ?? err.field;
    return (
        CUSTOM[`${err.field}.${err.code}`] ??
        TEMPLATES[err.code]?.(label, err.params) ??
        `${label} tidak valid`
    );
}

// dipakai di schema zod supaya messagenya sama dengan dari response BE
export function msg(field: string, code: string, params?: Params) {
    return messageFor({ field, code, params });
}
