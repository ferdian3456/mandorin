import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { HardHat, House } from '@/components/icons';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

export default function SelectRole() {
    const [isOwner, setIsOwner] = useState(true);

    return (
        <Screen
            header={<AppBar />}
            footer={
                <Button
                    value={`Lanjut sebagai ${isOwner ? 'pemilik rumah' : 'mandor'} `}
                    className='mb-3'
                    onPress={() => router.replace('/owner/home')}
                />
            }
        >
            <Text className='mt-6 text-display font-bold text-ink'>
                Kamu pakai Mandorku sebagai apa?
            </Text>
            <Text className='mt-2 text-body text-ink-soft '>
                Halo, Budi. Pilihan ini bisa kamu ganti nanti.
            </Text>

            <View className='mt-5 flex-row rounded-sheet bg-surface p-1 '>
                <Pressable
                    onPress={() => setIsOwner(true)}
                    className={`h-[45px] flex-1 flex-row items-center justify-center gap-x-2 rounded-card ${isOwner ? 'bg-primary-600' : ''}`}
                >
                    <House size={20} color={isOwner ? '#FFFFFF' : '#6B6B6B'} />
                    <Text
                        className={`text-body font-semibold ${isOwner ? 'text-white' : 'text-ink-soft'}`}
                    >
                        Pemilik rumah
                    </Text>
                </Pressable>

                <Pressable
                    onPress={() => setIsOwner(false)}
                    className={`h-[45px] flex-1 flex-row items-center justify-center gap-x-2 rounded-card ${!isOwner ? 'bg-primary-600' : ''}`}
                >
                    <HardHat
                        size={20}
                        color={!isOwner ? '#FFFFFF' : '#6B6B6B'}
                    />
                    <Text
                        className={`text-body font-semibold ${!isOwner ? 'text-white' : 'text-ink-soft'}`}
                    >
                        Mandor
                    </Text>
                </Pressable>
            </View>

            {/* owner */}
            {isOwner ? (
                <View className='mt-5 '>
                    <Image
                        source={require('../../../assets/images/role-pemilik.jpg')}
                        className='h-[290px] w-full rounded-sheet '
                    />
                    <View className='mt-4 flex flex-col gap-y-1'>
                        <Text className='text-title font-bold text-ink'>
                            Bangun rumah tanpa cemas soal uang
                        </Text>
                        <Text className='text-small text-ink-soft'>
                            Bandingkan penawaran mandor, tahan dana sampai tiap
                            tahap kamu setujui, lalu simpan laporan PDF-nya.
                        </Text>
                    </View>
                </View>
            ) : (
                <View className='mt-5 '>
                    <Image
                        source={require('../../../assets/images/role-mandor.jpg')}
                        className='h-[290px] w-full rounded-sheet '
                    />
                    <View className='mt-4 flex flex-col gap-y-1'>
                        <Text className='text-title font-bold text-ink'>
                            Dapat proyek dan bayaran yang jelas
                        </Text>
                        <Text className='text-small text-ink-soft'>
                            Temukan proyek di sekitarmu, kirim foto dan struk
                            lewat satu form, lalu terima upah tiap tahap
                            selesai.
                        </Text>
                    </View>
                </View>
            )}
        </Screen>
    );
}
