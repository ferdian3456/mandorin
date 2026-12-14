import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { View } from 'react-native';
import { router } from 'expo-router';
import { TextField } from '@/components/textfield';

export default function Login() {
    return (
        <Screen
            header={<AppBar />}
            footer={
                <>
                    <Button
                        value='Lanjut'
                        onPress={() => router.push('/create-password')}
                    />
                    <View className='my-3 flex flex-row justify-center items-center'>
                        <Text className='text-small text-ink-soft'>
                            Belum punya akun?{' '}
                        </Text>
                        <Text className='font-bold text-small text-primary-700'>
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
        </Screen>
    );
}
