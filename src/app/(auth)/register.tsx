import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { AppBar } from '@/components/appbar';
import { TextField } from '@/components/textfield';
import { Button } from '@/components/button';
import { View } from 'react-native';
import { router } from 'expo-router';
import { GoogleIcon } from '@/components/icons';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applyApiErrors } from '@/lib/applyApiErrors';
import { SignUpForm, signUpSchema } from '@/schemas/auth';
import { startSignup } from '@/services/auth';

export default function Register() {
    const {
        control,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting, submitCount },
    } = useForm<SignUpForm>({
        resolver: zodResolver(signUpSchema),
        defaultValues: { fullname: '', email: '', password: '' },
    });

    async function onSubmit(values: SignUpForm) {
        try {
            const res = await startSignup(
                values.fullname,
                values.email,
                values.password,
            );
            router.push({
                pathname: '/verify-otp',
                params: {
                    sessionId: res.sessionId,
                    email: values.email,
                    otpExpiresAt: String(res.otpExpiresAt),
                },
            });
        } catch (e) {
            applyApiErrors(e, {
                fields: ['fullname', 'email', 'password'],
                setFieldError: (field, message) =>
                    setError(field as keyof SignUpForm, { message }),
            });
        }
    }

    return (
        <Screen
            header={<AppBar />}
            footer={
                <>
                    <View className='my-3 flex flex-row justify-center items-center'>
                        <Text className='text-small text-ink-soft'>
                            Sudah punya akun?{' '}
                        </Text>
                        <Text
                            className='font-bold text-small text-primary-700'
                            onPress={() => router.push('/login')}
                        >
                            Masuk
                        </Text>
                    </View>
                </>
            }
        >
            <Text className='mt-6 text-display font-bold text-ink'>
                Kenalan dulu, yuk.
            </Text>
            <Text className='mt-2 text-body text-ink-soft'>
                Cukup dua data. Profil lengkap bisa nanti.
            </Text>
            <Controller
                control={control}
                name='fullname'
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label='Nama lengkap'
                        className='mt-6'
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={errors.fullname?.message}
                        shakeKey={submitCount}
                    />
                )}
            />
            <Controller
                control={control}
                name='email'
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label='Email'
                        className='mt-6'
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        keyboardType='email-address'
                        autoCapitalize='none'
                        autoComplete='email'
                        error={errors.email?.message}
                        shakeKey={submitCount}
                    />
                )}
            />
            <Controller
                control={control}
                name='password'
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextField
                        label='Password'
                        className='mt-4'
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        password
                        autoCapitalize='none'
                        autoComplete='password'
                        error={errors.password?.message}
                        shakeKey={submitCount}
                    />
                )}
            />
            <Text className='mt-5 text-small text-ink-soft'>
                Dengan lanjut, kamu setuju dengan{' '}
                <Text className='font-bold text-small text-primary-700'>
                    Syarat dan Ketentuan
                </Text>{' '}
                serta{' '}
                <Text className='font-bold text-small text-primary-700'>
                    Kebijakan Privasi
                </Text>
            </Text>
            <Button
                value={isSubmitting ? 'Memproses...' : 'Daftar'}
                onPress={() => {
                    if (isSubmitting) return;
                    handleSubmit(onSubmit)();
                }}
                className={`mt-6 ${isSubmitting ? 'opacity-60' : ''}`}
            />
            <View className='flex-row items-center gap-3 mt-5'>
                <View className='h-px flex-1 bg-line' />
                <Text className='text-caption font-semibold leading-4 text-ink-soft'>
                    atau
                </Text>
                <View className='h-px flex-1 bg-line' />
            </View>

            <Button
                icon={<GoogleIcon />}
                value='Masuk dengan Google'
                className='mt-5'
                variant='outline'
            />
        </Screen>
    );
}
