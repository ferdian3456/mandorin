import { AppBar } from '@/components/appbar';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { View, TextInput } from 'react-native';
import { useRef, useState, ComponentRef, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import Animated from 'react-native-reanimated';
import { verifyOtp } from '@/services/auth';
import { applyApiErrors } from '@/lib/applyApiErrors';
import { useShake } from '@/hooks/useShake';

const OTP_LENGTH = 6;

export default function VerifyOtp() {
    const params = useLocalSearchParams<{
        sessionId: string;
        email: string;
        otpExpiresAt: string;
    }>();

    const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
    const [code, setCode] = useState('');
    const [error, setError] = useState<string>();
    const [submitting, setSubmitting] = useState(false);
    const { shake, shakeStyle } = useShake();
    const sessionId = params.sessionId;
    const email = params.email;
    const otpExpiresAt = Number(params.otpExpiresAt);

    const backToRegister = () => router.replace('/register');

    const [remaining, setRemaining] = useState(() =>
        Math.max(0, otpExpiresAt - Math.floor(Date.now() / 1000)),
    );

    useEffect(() => {
        const id = setInterval(() => {
            setRemaining(
                Math.max(0, otpExpiresAt - Math.floor(Date.now() / 1000)),
            );
        }, 1000);
        return () => clearInterval(id);
    }, [otpExpiresAt]);

    const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
    const ss = String(remaining % 60).padStart(2, '0');

    async function submit(otp: string) {
        setSubmitting(true);
        try {
            await verifyOtp(sessionId, otp, 'register');
            router.push({
                pathname: '/select-role',
                params: {
                    sessionId: sessionId,
                },
            });
        } catch (e) {
            setCode('');
            applyApiErrors(e, {
                fields: ['otp'],
                setFieldError: (_, message) => {
                    setError(message);
                    shake();
                },
                actions: {
                    'sessionId.NOT_FOUND': backToRegister,
                    'sessionId.INVALID_FORMAT': backToRegister,
                    'sessionId.REQUIRED': backToRegister,
                    'sessionId.INVALID_STEP': backToRegister,
                },
            });
            inputRef.current?.focus();
        } finally {
            setSubmitting(false);
        }
    }

    function handleChange(text: string) {
        const digits = text.replace(/\D/g, '').slice(0, OTP_LENGTH);
        setCode(digits);
        if (error) setError(undefined);
        if (digits.length === OTP_LENGTH && !submitting) {
            submit(digits);
        }
    }

    return (
        <Screen header={<AppBar />}>
            <Text className='mt-6 text-display font-bold text-ink'>
                Cek email kamu.
            </Text>
            <Text className='text-body mt-2 text-ink-soft'>
                Kode 6 digit sudah kami kirim ke{' '}
                <Text className='font-bold text-body text-ink'>{email}</Text>
                {'.'}
                <Text
                    className='font-bold text-body text-primary-700'
                    onPress={backToRegister}
                >
                    Ubah email
                </Text>
            </Text>

            <View className='mt-8'>
                <Animated.View
                    style={shakeStyle}
                    className='flex-row justify-between'
                >
                    {Array.from({ length: OTP_LENGTH }, (_, i) => {
                        const border = error
                            ? 'border-danger'
                            : code.length === i
                              ? 'border-primary'
                              : 'border-line';
                        return (
                            <View
                                key={i}
                                className={`h-14 w-12 items-center justify-center rounded-field border-1.5 bg-white ${border}`}
                            >
                                <Text className='text-title font-bold text-ink'>
                                    {code[i] ?? ''}
                                </Text>
                            </View>
                        );
                    })}
                </Animated.View>

                <TextInput
                    ref={inputRef}
                    value={code}
                    onChangeText={handleChange}
                    maxLength={OTP_LENGTH}
                    keyboardType='number-pad'
                    textContentType='oneTimeCode'
                    autoComplete='one-time-code'
                    autoFocus
                    editable={!submitting}
                    className='absolute inset-0 opacity-0'
                />
            </View>

            {error ? (
                <Text className='mt-2 text-small text-danger'>{error}</Text>
            ) : null}

            {submitting ? (
                <Text className='text-body mt-4 text-ink-soft'>
                    Memverifikasi...
                </Text>
            ) : (
                <Text className='text-body mt-4 text-ink-soft'>
                    Kode akan expired dalam {'  '}
                    <Text className='text-body font-bold text-ink'>{`${mm}:${ss}`}</Text>
                </Text>
            )}
        </Screen>
    );
}
