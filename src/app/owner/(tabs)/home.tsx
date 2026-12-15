import {
    Bell,
    ClipboardText,
    Handshake,
    Plus,
    Receipt,
} from '@/components/icons';
import { ProgressBar } from '@/components/progressbar';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { View } from 'react-native';

export default function Home() {
    return (
        <Screen scroll edges={['top']} className='pb-6'>
            <View className='flex-row items-center justify-between mt-5'>
                <Text className='text-title font-bold text-ink'>
                    Selamat pagi,{'\n'}Pak Budi
                </Text>
                <View className='p-3 rounded-full bg-[#F0F0F0]'>
                    <Bell size={24} />
                </View>
            </View>

            {/* card */}
            <View className='mt-4 rounded-sheet bg-primary pb-5 pl-[15px] pr-3.5 pt-3.5'>
                <View className='flex flex-row justify-between'>
                    <Text className=' text-white text-label font-semibold'>
                        Dana ditampung
                    </Text>
                    <View className='bg-white flex flex-row gap-x-2 justify-center items-center px-2 py-2 rounded-field'>
                        <Plus color='#B8401C' size={13}></Plus>
                        <Text className='font-bold text-primary-700 text-tiny'>
                            Setor dana
                        </Text>
                    </View>
                </View>
                <Text className='font-bold text-[22px] text-white mt-[6px]'>
                    Rp 150.000.000
                </Text>
            </View>

            {/* menungggu Menunggu Keputusanmu */}
            <View className='mt-5'>
                <Text className='text-subtitle text-ink font-bold'>
                    Menunggu keputusanmu
                </Text>
                <View className='flex flex-row gap-x-3 mt-3'>
                    {/* struk */}
                    <View className='flex-1 rounded-card bg-surface px-2.5 py-3'>
                        <Receipt size={28} />
                        <Text
                            numberOfLines={1}
                            className='mt-2.5 text-label font-bold text-ink'
                        >
                            3 struk
                        </Text>
                        <Text
                            numberOfLines={1}
                            className='text-[13px] text-ink-soft'
                        >
                            perlu disetujui
                        </Text>
                    </View>

                    {/* penawaran */}
                    <View className='flex-1 rounded-card bg-surface px-2.5 py-3'>
                        <Handshake size={28} />
                        <Text
                            numberOfLines={1}
                            className='mt-2.5 text-label font-bold text-ink'
                        >
                            3 penawaran
                        </Text>
                        <Text
                            numberOfLines={1}
                            className='text-[13px] text-ink-soft'
                        >
                            masuk
                        </Text>
                    </View>

                    {/* milestone */}
                    <View className='flex-1 rounded-card bg-surface px-2.5 py-3'>
                        <ClipboardText size={28} />
                        <Text
                            numberOfLines={1}
                            className='mt-2.5 text-label font-bold text-ink'
                        >
                            1 milestone
                        </Text>
                        <Text
                            numberOfLines={1}
                            className='text-[13px] text-ink-soft'
                        >
                            siap ditinjau
                        </Text>
                    </View>
                </View>
            </View>

            <View className='mt-5'>
                <View className='flex flex-row justify-between items-center'>
                    <Text className='text-subtitle text-ink font-bold'>
                        Proyek aktif
                    </Text>
                    <Text className='text-small text-primary-700 font-bold'>
                        2 Proyek
                    </Text>
                </View>
                <View className='flex flex-col gap-y-3'>
                    {/* 1 */}
                    <View className='mt-3 overflow-hidden rounded-card border-1.5 border-line'>
                        <Image
                            source={require('../../../../assets/images/project-kebayoran.jpg')}
                            contentFit='cover'
                            contentPosition={{ left: '50%', top: '22%' }}
                            className='h-[128px] w-full'
                        />
                        <View className='px-4 py-4'>
                            <Text className='font-bold text-ink text-label'>
                                Renovasi Rumah Kebayoran
                            </Text>
                            <Text className='text-ink-soft text-small mt-0.5'>
                                Mandor: Pak Ahmad Fauzi
                            </Text>
                            <View className='mt-3 flex flex-row justify-between'>
                                <Text className='text-label font-bold text-ink'>
                                    Pengecoran lantai 2
                                </Text>
                                <Text className='text-label font-bold text-primary-700'>
                                    40%
                                </Text>
                            </View>
                            <ProgressBar
                                value={40}
                                className='mt-2 h-2 bg-primary-100'
                            />
                            <Text className='text-small text-ink-soft mt-2'>
                                Milestone 2 dari 5
                            </Text>
                        </View>
                    </View>

                    {/* 2 */}
                    <View className='mt-3 overflow-hidden rounded-card border-1.5 border-line'>
                        <Image
                            source={require('../../../../assets/images/project-cilandak.jpg')}
                            contentFit='cover'
                            contentPosition={{ left: '50%', top: '22%' }}
                            className='h-[128px] w-full'
                        />
                        <View className='px-4 py-4'>
                            <Text className='font-bold text-ink text-label'>
                                Renovasi Teras Cilandak
                            </Text>
                            <Text className='text-ink-soft text-small mt-0.5'>
                                Mandor: Pak Hendra Wijaya{' '}
                            </Text>
                            <View className='mt-3 flex flex-row justify-between'>
                                <Text className='text-label font-bold text-ink'>
                                    Pasang rangka atap carport{' '}
                                </Text>
                                <Text className='text-label font-bold text-primary-700'>
                                    15%
                                </Text>
                            </View>
                            <ProgressBar
                                value={15}
                                className='mt-2 h-2 bg-primary-100'
                            />
                            <Text className='text-small text-ink-soft mt-2'>
                                Milestone 1 dari 4
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </Screen>
    );
}
