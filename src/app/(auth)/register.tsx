import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { AppBar } from '@/components/appbar';
import { TextField } from '@/components/textfield';
import { Button } from '@/components/button';
import { View } from 'react-native';
import { router } from 'expo-router';
import { GoogleIcon } from '@/components/icons';

export default function Register() {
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
            <TextField label='Nama lengkap' className='mt-6' />
            <TextField label='Email' className='mt-4' />
            <TextField label='Password' className='mt-4' />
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
                value='Daftar'
                onPress={() => router.push('/verify-otp')}
                className='mt-6'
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
