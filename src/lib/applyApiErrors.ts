import Toast from 'react-native-toast-message';
import { ApiError } from '@/lib/api';
import { messageFor } from '@/lib/errorMessages';

type Options = {
    fields: string[];
    setFieldError: (field: string, message: string) => void;
    actions?: Record<string, () => void>;
};

function toast(message: string) {
    Toast.show({ type: 'error', text1: message });
}

export function applyApiErrors(
    e: unknown,
    { fields, setFieldError, actions = {} }: Options,
) {
    if (!(e instanceof ApiError)) return toast('Terjadi kesalahan, coba lagi');
    if (e.status === 0) return toast('Tidak ada koneksi internet');
    if (e.status >= 500)
        return toast('Server sedang bermasalah, coba beberapa saat lagi');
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
