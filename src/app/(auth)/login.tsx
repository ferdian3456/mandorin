import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { View } from 'react-native';
import { router } from 'expo-router';
import { TextField } from '@/components/textfield';
import { GoogleIcon } from '@/components/icons';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applyApiErrors } from '@/lib/applyApiErrors';
import { saveTokens } from '@/lib/token';
import { signIn } from '@/services/auth';
import { signInSchema, SignInForm } from '@/schemas/auth';

export default function Login() {
    const {
        control,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting, submitCount },
    } = useForm<SignInForm>({
        resolver: zodResolver(signInSchema),
        defaultValues: { email: '', password: '' },
    });

    async function onSubmit(values: SignInForm) {
        try {
            const res = await signIn(values.email, values.password);
            await saveTokens(res.accessToken, res.refreshToken);
            router.replace('/owner/home');
        } catch (e) {
            applyApiErrors(e, {
                fields: ['email', 'password'],
                setFieldError: (field, message) =>
                    setError(field as keyof SignInForm, { message }),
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
                            Belum punya akun?{' '}
                        </Text>
                        <Text
                            className='font-bold text-small text-primary-700'
                            onPress={() => router.push('/register')}
                        >
                            Daftar
                        </Text>
                    </View>
                </>
            }
        >
            <Text className='mt-6 text-display font-bold text-ink'>
                Masuk ke proyekmu.
            </Text>
            <Text className='mt-2 text-body text-ink-soft'>
                Pakai email dan password kamu.
            </Text>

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
            <Text
                className='text-caption text-primary-700 font-bold text-right mt-4'
                onPress={() => router.push('/forgot-password')}
            >
                Lupa Password?
            </Text>
            <Button
                value={isSubmitting ? 'Memproses...' : 'Lanjut'}
                onPress={() => {
                    if (isSubmitting) return;
                    handleSubmit(onSubmit)();
                }}
                className={`mt-6 ${isSubmitting ? 'opacity-60' : ''}`}
            />

            {/* atau */}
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
