import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { View } from 'react-native';
import { router } from 'expo-router';
import { TextField } from '@/components/textfield';
import { GoogleIcon } from '@/components/icons';

export default function Login() {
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

            <TextField label='Email' className='mt-6' />
            <TextField label='Password' className='mt-4' />
            <Text
                className='text-caption text-primary-700 font-bold text-right mt-4'
                onPress={() => router.push('/forgot-password')}
            >
                Lupa Password?
            </Text>
            <Button
                value='Lanjut'
                onPress={() => router.replace('/owner/home')}
                className='mt-6'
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
