import { CheckBold, Setting, Star, Verified } from '@/components/icons';
import { ProgressBar } from '@/components/progressbar';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { View } from 'react-native';

export default function Account() {
    return (
        <Screen scroll edges={['top']} className='pb-6'>
            <View className='mt-5 items-end'>
                <Setting color='#222222' />
            </View>
            <View className='flex flex-col items-center'>
                <Image
                    source={require('../../../../assets/images/owner.png')}
                    contentFit='cover'
                    className='size-24 rounded-full'
                />
                <View className='mt-3 flex flex-col gap-y-1'>
                    <Text className='text-title font-bold text-ink text-center'>
                        Budi Santoso
                    </Text>
                    <Text className='text-ink-soft text-label text-center'>
                        Pemilik rumah di Kebayoran Baru
                    </Text>
                </View>
                <View className='bg-[#eaf5ef] rounded-full items-center flex flex-row mt-2 py-1.5 px-3 gap-x-2 '>
                    <Verified color='#2e7d5b' size={14} />
                    <Text className='text-success font-semibold text-small'>
                        Identitas terverifikasi
                    </Text>
                </View>
            </View>

            <View className='mt-5 flex-row'>
                <View className='flex-1 items-center'>
                    <Text className='text-title font-bold tracking-tight text-ink'>
                        3
                    </Text>
                    <Text className='mt-0.5 text-[13px] leading-[18px] text-ink-soft'>
                        Proyek
                    </Text>
                </View>

                <View className='flex-1 items-center border-l border-line'>
                    <Text className='text-title font-bold tracking-tight text-ink'>
                        6
                    </Text>
                    <Text className='mt-0.5 text-[13px] leading-[18px] text-ink-soft'>
                        Milestone selesai
                    </Text>
                </View>

                <View className='flex-1 items-center border-l border-line'>
                    <Text className='text-title font-bold tracking-tight text-ink'>
                        1
                    </Text>
                    <Text className='mt-0.5 text-[13px] leading-[18px] text-ink-soft'>
                        Ulasan diberi
                    </Text>
                </View>
            </View>

            {/* divider */}
            <View className='-mx-gutter mt-5 h-2 bg-surface' />

            <View className='mt-5 flex flex-row justify-between'>
                <Text className='font-bold text-subtitle text-ink'>
                    Proyek saya
                </Text>
                <Text className='font-semibold text-body text-primary-700'>
                    Lihat Semua
                </Text>
            </View>

            <View className='mt-4 flex flex-col '>
                {/* 1 */}
                <View className='flex flex-row gap-x-3 pt-1 pb-3 '>
                    <Image
                        source={require('../../../../assets/images/project-renovasi-rumah.jpg')}
                        contentFit='cover'
                        className='size-16 rounded-card'
                    />
                    <View className='flex-1'>
                        <View className=''>
                            <View className='flex flex-row justify-between'>
                                <Text className='text-body font-bold text-ink'>
                                    Renovasi Rumah Kebayoran
                                </Text>
                                <Text className='text-small text-primary-700 font-bold'>
                                    40%
                                </Text>
                            </View>
                            <Text className='mt-[1px] text-ink-soft text-caption'>
                                Mandor: Pak Ahmad Fauzi
                            </Text>
                        </View>
                        <ProgressBar
                            value={40}
                            className='mt-2 h-2 bg-primary-100'
                        />
                        <Text className='text-ink-soft text-caption mt-2'>
                            Milestone 2 dari 5
                        </Text>
                    </View>
                </View>

                {/* 2 */}
                <View className='flex flex-row gap-x-3 pt-1 pb-3 '>
                    <Image
                        source={require('../../../../assets/images/project-rumah-dua-lantai.jpg')}
                        contentFit='cover'
                        className='size-16 rounded-card'
                    />
                    <View className='flex-1'>
                        <View className=''>
                            <View className='flex flex-row justify-between'>
                                <Text className='text-body font-bold text-ink'>
                                    Rumah dua lantai
                                </Text>
                                <Text className='text-small text-primary-700 font-bold'>
                                    70%
                                </Text>
                            </View>
                            <Text className='mt-[1px] text-ink-soft text-caption'>
                                Mandor: Pak Slamet Riyadi
                            </Text>
                        </View>
                        <ProgressBar
                            value={70}
                            className='mt-2 h-2 bg-primary-100'
                        />
                        <Text className='text-ink-soft text-caption mt-2'>
                            Milestone 3 dari 5
                        </Text>
                    </View>
                </View>
            </View>

            <View className='mt-5 flex flex-row justify-between'>
                <Text className='font-bold text-subtitle text-ink'>
                    Mandor tersimpan
                </Text>
                <Text className='font-semibold text-body text-primary-700'>
                    Lihat Semua
                </Text>
            </View>

            <View className='mt-5 flex-row'>
                {/* 1 */}
                <View className='flex-1 items-center'>
                    <Image
                        source={require('../../../../assets/images/avatar-ahmad-fauzi.jpg')}
                        contentFit='cover'
                        className='size-[60px] rounded-full'
                    />
                    <Text className='mt-2 text-[13px] font-semibold leading-[18px] text-ink'>
                        Ahmad
                    </Text>
                    <View className='flex-row items-center gap-x-1'>
                        <Star color='#FFD250' size={12} />
                        <Text className='text-caption text-ink-soft'>4,9</Text>
                    </View>
                </View>

                {/* 2 */}
                <View className='flex-1 items-center'>
                    <Image
                        source={require('../../../../assets/images/avatar-ahmad-fauzi.jpg')}
                        contentFit='cover'
                        className='size-[60px] rounded-full'
                    />
                    <Text className='mt-2 text-[13px] font-semibold leading-[18px] text-ink'>
                        Dedi
                    </Text>
                    <View className='flex-row items-center gap-x-1'>
                        <Star color='#FFD250' size={12} />
                        <Text className='text-caption text-ink-soft'>4,8</Text>
                    </View>
                </View>

                {/* 3 */}
                <View className='flex-1 items-center'>
                    <Image
                        source={require('../../../../assets/images/avatar-slamet-riyadi.jpg')}
                        contentFit='cover'
                        className='size-[60px] rounded-full'
                    />
                    <Text className='mt-2 text-[13px] font-semibold leading-[18px] text-ink'>
                        Slamet
                    </Text>
                    <View className='flex-row items-center gap-x-1'>
                        <Star color='#FFD250' size={12} />
                        <Text className='text-caption text-ink-soft'>4,6</Text>
                    </View>
                </View>

                {/* 4 */}
                <View className='flex-1 items-center'>
                    <Image
                        source={require('../../../../assets/images/avatar-slamet-riyadi.jpg')}
                        contentFit='cover'
                        className='size-[60px] rounded-full'
                    />
                    <Text className='mt-2 text-[13px] font-semibold leading-[18px] text-ink'>
                        Hendra
                    </Text>
                    <View className='flex-row items-center gap-x-1'>
                        <Star color='#FFD250' size={12} />
                        <Text className='text-caption text-ink-soft'>4,7</Text>
                    </View>
                </View>
            </View>
        </Screen>
    );
}
