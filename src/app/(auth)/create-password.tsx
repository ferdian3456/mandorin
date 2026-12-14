import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { TextField } from '@/components/textfield';

export default function CreatePassword() {
    return (
        <Screen header={<AppBar />} footer={<Button value='Lanjut' />}>
            <Text className='mt-6 text-display font-bold text-ink'>
                Buat Password.
            </Text>
            <Text className='text-body mt-2 text-ink-soft'>
                Password ini dipakai bersama emailmu untuk masuk berikutnya.
            </Text>
            <TextField label='Password' className='mt-6'></TextField>
        </Screen>
    );
}
