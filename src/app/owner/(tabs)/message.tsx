import { SlidersHorizontal } from '@/components/icons';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

export default function Message() {
    return (
        <Screen scroll edges={['top']} className='pb-6'>
            {/* header */}
            <View className='mt-5 items-center justify-center'>
                <Text className='text-subtitle font-bold text-ink'>Pesan</Text>
                <Pressable
                    hitSlop={12}
                    className='absolute bottom-0 right-0 top-0 justify-center'
                >
                    <SlidersHorizontal size={24} />
                </Pressable>
            </View>

            {/* semua dibaca belum dibaca */}
            <View className='mt-6 flex flex-row gap-x-2 '>
                <View className='bg-primary-600 px-4 py-3 rounded-full items-center justify-center'>
                    <Text className='text-white text-caption font-semibold'>
                        Semua
                    </Text>
                </View>
                <View className='bg-surface px-4 py-3 rounded-full items-center justify-center'>
                    <Text className='text-ink text-caption font-semibold'>
                        Belum dibaca
                    </Text>
                </View>
            </View>

            {/* list pesan */}
            <View className='flex flex-col mt-2'>
                {/* 1 */}
                <View className='flex flex-row gap-x-3 py-3'>
                    <Image
                        source={require('../../../../assets/images/role-mandor.jpg')}
                        contentFit='cover'
                        contentPosition={{ left: '50%', top: '25%' }}
                        className='h-11 w-11 rounded-full'
                    />
                    <View className='flex-1'>
                        <View className='flex flex-1 items-center  flex-row justify-between gap-x-2'>
                            <Text className='text-ink font-bold text-label'>
                                Dedi Supriyadi
                            </Text>
                            <View className='bg-surface rounded-sm px-2 py-[2px]'>
                                <Text className='text-caption text-ink-soft font-semibold'>
                                    Kebayoran
                                </Text>
                            </View>
                            <Text className='ml-auto text-primary-700 text-caption font-bold'>
                                09.41
                            </Text>
                        </View>
                        <View className='mt-[2px] flex flex-row justify-between items-center'>
                            <Text className='font-semibold text-ink text-small'>
                                Foto besi lantai 2 sudah saya unggah, Pak.
                            </Text>
                            <View className='size-5 bg-primary-600 rounded-full items-center justify-center'>
                                <Text className='font-semibold text-white text-center text-tiny'>
                                    2
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* 2 */}
                <View className='flex flex-row gap-x-3 py-3'>
                    <Image
                        source={require('../../../../assets/images/avatar-ahmad-fauzi.jpg')}
                        contentFit='cover'
                        contentPosition={{ left: '50%', top: '30%' }}
                        className='h-11 w-11 rounded-full'
                    />
                    <View className='flex-1'>
                        <View className='flex flex-1 items-center  flex-row justify-between gap-x-2'>
                            <Text className='text-ink font-bold text-label'>
                                Ahmad Fauzi
                            </Text>
                            <View className='bg-surface rounded-sm px-2 py-[2px]'>
                                <Text className='text-caption text-ink-soft font-semibold'>
                                    Kebayoran
                                </Text>
                            </View>
                            <Text className='ml-auto text-ink-soft text-caption '>
                                Kemarin
                            </Text>
                        </View>
                        <View className='mt-[2px] flex flex-row justify-between'>
                            <Text className=' text-ink-soft text-small'>
                                Baik Pak, saya bisa survei Sabtu pagi.
                            </Text>
                        </View>
                    </View>
                </View>

                {/* 3 */}
                <View className='flex flex-row gap-x-3 py-3'>
                    <Image
                        source={require('../../../../assets/images/avatar-slamet-riyadi.jpg')}
                        contentFit='cover'
                        contentPosition={{ left: '82%', top: '40%' }}
                        className='h-11 w-11 rounded-full'
                    />
                    <View className='flex-1'>
                        <View className='flex flex-1 items-center  flex-row justify-between gap-x-2'>
                            <Text className='text-ink font-bold text-label'>
                                Slamet Riyadi
                            </Text>
                            <View className='bg-surface rounded-sm px-2 py-[2px]'>
                                <Text className='text-caption text-ink-soft font-semibold'>
                                    Kebayoran
                                </Text>
                            </View>
                            <Text className='ml-auto text-ink-soft text-caption '>
                                Sel
                            </Text>
                        </View>
                        <View className='mt-[2px] flex flex-row justify-between'>
                            <Text className=' text-ink-soft text-small'>
                                Anda: Apakah harga sudah termasuk cat?
                            </Text>
                        </View>
                    </View>
                </View>

                {/* 4 */}
                <View className='flex flex-row gap-x-3 py-3'>
                    <View className='h-11 w-11 items-center justify-center rounded-full bg-surface'>
                        <Text className='text-label font-bold text-ink-soft'>
                            BH
                        </Text>
                    </View>
                    <View className='flex-1'>
                        <View className='flex flex-1 items-center  flex-row justify-between gap-x-2'>
                            <Text className='text-ink font-bold text-label'>
                                Bambang Hartono
                            </Text>
                            <View className='bg-surface rounded-sm px-2 py-[2px]'>
                                <Text className='text-caption text-ink-soft font-semibold'>
                                    Kebayoran
                                </Text>
                            </View>
                            <Text className='ml-auto text-ink-soft text-caption '>
                                3 Des
                            </Text>
                        </View>
                        <View className='mt-[2px] flex flex-row justify-between'>
                            <Text className=' text-ink-soft text-small'>
                                Terima kasih, penawaran sudah saya kirim.
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </Screen>
    );
}
