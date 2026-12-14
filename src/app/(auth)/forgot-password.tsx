import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { TextField } from '@/components/textfield';
import { router } from 'expo-router';

export default function ForgotPassword() {
    return (
        <Screen
            header={<AppBar />}
            footer={
                <Button
                    value='Lanjut'
                    className='mb-3'
                    onPress={() => router.push('/select-role')}
                />
            }
        >
            <Text className='mt-6 text-display font-bold text-ink'>
                Lupa Password?
            </Text>
            <Text className='text-body mt-2 text-ink-soft'>
                Masukkan email kamu. Kami kirim kode untuk membuat password
                baru.
            </Text>
            <TextField label='Email' className='mt-6'></TextField>
        </Screen>
    );
}
