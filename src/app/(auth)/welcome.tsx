import { View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/button';
import { Text } from '@/components/text';

export default function Welcome() {
    const insets = useSafeAreaInsets();

    return (
        <View className='flex-1 bg-white'>
            {/* foto */}
            <Image
                source={require('../../../assets/images/welcome-hero.jpg')}
                contentFit='cover'
                contentPosition='top'
                className='absolute left-0 top-0 h-[68%] w-full'
            />

            {/* logo */}
            <View
                className='flex-row items-center justify-center gap-x-2'
                style={{ paddingTop: insets.top + 16 }}
            >
                <Image
                    source={require('../../../assets/images/logo-mark-brand.svg')}
                    contentFit='contain'
                    className='h-6 w-10'
                />
                <Text className='text-title font-extrabold tracking-tight text-white'>
                    MandorKu
                </Text>
            </View>

            {/* card */}
            <View
                className='absolute inset-x-0 bottom-0 rounded-t-modal bg-white px-gutter pt-8'
                style={{ paddingBottom: insets.bottom + 16 }}
            >
                <Text className='text-hero font-bold leading-[40px] tracking-tight text-ink'>
                    Mandor yang tepat, proyek yang tepat.
                </Text>
                <Text className='mt-3 text-body text-ink-soft'>
                    Progres terpantau, upah pasti cair. Pemilik dan mandor
                    sama-sama tenang.
                </Text>

                <View className='mt-8'>
                    <Button
                        value='Mulai sekarang'
                        onPress={() => router.push('/register')}
                    />
                    <View className='my-3 flex-row items-center justify-center gap-x-1'>
                        <Text className='text-body text-ink-soft'>
                            Sudah punya akun?
                        </Text>
                        <Text
                            className='text-body font-bold text-primary-700'
                            onPress={() => router.push('/login')}
                        >
                            Masuk
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
