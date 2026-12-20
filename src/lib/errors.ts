import Toast from 'react-native-toast-message';
import { ApiError, FieldError } from '@/lib/api';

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

export function msg(field: string, code: string, params?: Params) {
    return messageFor({ field, code, params });
}

type ApplyOptions = {
    fields: string[];
    setFieldError: (field: string, message: string) => void;
    actions?: Record<string, () => void>; // key: 'field.CODE'
};

function toast(message: string) {
    Toast.show({ type: 'error', text1: message });
}

export function applyApiErrors(
    e: unknown,
    { fields, setFieldError, actions = {} }: ApplyOptions,
) {
    if (!(e instanceof ApiError)) return toast('Terjadi kesalahan, coba lagi');
    if (e.status === 0) return toast('Tidak ada koneksi internet');
    if (e.status >= 500) {
        return toast('Server sedang bermasalah, coba beberapa saat lagi');
    }
    if (e.errors.length === 0) return toast('Terjadi kesalahan, coba lagi');

    e.errors.forEach((err) => {
        const message = messageFor(err);

        if (fields.includes(err.field)) {
            setFieldError(err.field, message);
        } else {
            toast(message);
        }

        actions[`${err.field}.${err.code}`]?.();
    });
}
