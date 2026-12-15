import { AppBar } from '@/components/appbar';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { View } from 'react-native';
import { useState } from 'react';
import { TextInput } from 'react-native';

export default function VerifyOtp() {
    const [code, setCode] = useState('');
    return (
        <Screen header={<AppBar />}>
            <Text className='mt-6 text-display font-bold text-ink'>
                Cek email kamu.
            </Text>
            <Text className='text-body mt-2 text-ink-soft'>
                Kode 6 digit sudah kami kirim ke{' '}
                <Text className='font-bold text-body text-ink'>
                    budi@email.com
                </Text>
                {'.'} Silahkan dicek atau{' '}
                <Text className='font-bold text-body text-primary-700'>
                    Ubah email
                </Text>
            </Text>

            <View className='mt-8'>
                <View className='flex-row justify-between'>
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <View
                            key={i}
                            className={`h-14 w-12 items-center justify-center rounded-field border-1.5 bg-white ${code.length === i ? 'border-primary' : 'border-line'}`}
                        >
                            <Text className='text-title font-bold text-ink'>
                                {code[i] ?? ''}
                            </Text>
                        </View>
                    ))}
                </View>

                <TextInput
                    value={code}
                    onChangeText={(text) => setCode(text.replace(/\D/g, ''))}
                    maxLength={6}
                    keyboardType='number-pad'
                    textContentType='oneTimeCode'
                    autoFocus
                    className='absolute inset-0 opacity-0'
                />
            </View>

            <Text className='text-body mt-4 text-ink-soft'>
                Kirim ulang kode dalam{' '}
                <Text className='text-body font-bold text-ink'>00:42</Text>
            </Text>
        </Screen>
    );
}
