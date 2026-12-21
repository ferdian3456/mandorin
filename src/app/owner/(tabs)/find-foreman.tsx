import {
    CheckBold,
    Filter,
    MangifyingGlass,
    MapPin,
    NavigationArrow,
    Star,
    Verified,
} from '@/components/icons';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { ScrollView, View } from 'react-native';
import {
    SafeAreaView,
    useSafeAreaInsets,
} from 'react-native-safe-area-context';

export default function FindForeman() {
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView
            edges={['top']}
            style={{ flex: 1, backgroundColor: '#808080' }}
        >
            <View className='px-gutter pt-5 '>
                <View className='flex flex-row px-[16px] py-[14px] rounded-[14px] bg-white items-center '>
                    <MangifyingGlass size={20} />
                    <View className='flex flex-row gap-x-[6px] ml-3'>
                        <Text className='text-small text-ink font-bold'>
                            Renovasi rumah
                        </Text>
                        <Text className='text-small text-ink-soft'>
                            Kebayoran Baru
                        </Text>
                    </View>

                    <View className='flex flex-row ml-auto'>
                        <View className='bg-line w-[1px] ml-auto'></View>
                        <Filter />
                    </View>
                </View>
            </View>

            <ScrollView
                className='flex-1'
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View
                    className='mt-6 flex-1 bg-white rounded-t-modal px-gutter pt-8'
                    style={{ paddingBottom: insets.bottom + 16 }}
                >
                    {/* chip */}
                    <View className='flex flex-row gap-x-2 '>
                        <View className='flex flex-row px-[14px] py-2 bg-primary gap-x-2  items-center rounded-full'>
                            <CheckBold size={12} color='#FFFFFF' />
                            <Text className='text-white text-caption font-bold'>
                                Terverifikasi
                            </Text>
                        </View>

                        <View className='flex flex-row items-center gap-x-2 rounded-full border-2 border-line bg-white px-[14px] py-2'>
                            <Text className='text-caption font-bold text-ink'>
                                Rating 4,5+
                            </Text>
                        </View>

                        <View className='flex flex-row items-center gap-x-2 rounded-full border-2 border-line bg-white px-[14px] py-2'>
                            <Text className='text-caption font-bold text-ink'>
                                Mulai {'< 1bulan'}
                            </Text>
                        </View>
                    </View>
                    <Text className='text-small text-ink-soft mt-4'>
                        24 Mandor di area peta
                    </Text>

                    {/* list mandor */}
                    <View className='mt-3 flex flex-col gap-y-3'>
                        <View className='overflow-hidden rounded-card border-1.5 border-line'>
                            <View className='h-[176px] flex-row gap-x-0.5'>
                                <Image
                                    source={require('../../../../assets/images/welcome-hero.jpg')}
                                    contentFit='cover'
                                    contentPosition='top'
                                    className='flex-[2]'
                                />
                                <View className='flex-1 gap-y-0.5'>
                                    <Image
                                        source={require('../../../../assets/images/project-kebayoran.jpg')}
                                        contentFit='cover'
                                        className='h-[87px] w-full'
                                    />
                                    <Image
                                        source={require('../../../../assets/images/project-cilandak.jpg')}
                                        contentFit='cover'
                                        className='h-[87px] w-full'
                                    />
                                </View>
                            </View>

                            <View className='px-3 py-3'>
                                <View className='flex flex-row gap-x-3'>
                                    <Image
                                        source={require('../../../../assets/images/avatar-ahmad-fauzi.jpg')}
                                        contentFit='cover'
                                        className='size-11 rounded-full'
                                    />
                                    <View className='flex-1 gap-y-1'>
                                        <View className='flex-row items-center justify-between'>
                                            <View className='flex flex-row gap-x-2 items-center'>
                                                <Text className='font-bold text-label text-ink'>
                                                    Ahmad Fauzi
                                                </Text>
                                                <Verified
                                                    size={18}
                                                    color='#1d4ed8'
                                                />
                                            </View>
                                            <View className='flex flex-row gap-x-1 items-center '>
                                                <Star
                                                    color='#FFD250'
                                                    size={20}
                                                />
                                                <Text className='font-bold text-label text-ink'>
                                                    4.9
                                                </Text>
                                                <Text className='font-bold text-label text-ink-soft'>
                                                    (128)
                                                </Text>
                                            </View>
                                        </View>
                                        {/* pasar minggu */}
                                        <View className='flex flex-row gap-x-1 items-center'>
                                            <MapPin size={14} color='#6b6b6b' />
                                            <Text className='text-caption text-ink-soft'>
                                                Pasar Minggu
                                            </Text>
                                        </View>

                                        <View className='flex flex-row gap-x-1 items-center'>
                                            <NavigationArrow
                                                size={14}
                                                color='#6b6b6b'
                                            />
                                            <Text className='text-caption text-ink-soft'>
                                                2,1 km dari proyekmu
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <View className='mt-4 flex flex-row justify-between'>
                                    <Text className='text-ink-soft text-small'>
                                        Perkiraan untuk 180 m
                                    </Text>
                                    <Text className='font-bold text-label text-ink'>
                                        Rp 215-250 jt
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View className='overflow-hidden rounded-card border-1.5 border-line'>
                            <View className='h-[176px] flex-row gap-x-0.5'>
                                <Image
                                    source={require('../../../../assets/images/welcome-hero.jpg')}
                                    contentFit='cover'
                                    contentPosition='top'
                                    className='flex-[2]'
                                />
                                <View className='flex-1 gap-y-0.5'>
                                    <Image
                                        source={require('../../../../assets/images/project-kebayoran.jpg')}
                                        contentFit='cover'
                                        className='h-[87px] w-full'
                                    />
                                    <Image
                                        source={require('../../../../assets/images/project-cilandak.jpg')}
                                        contentFit='cover'
                                        className='h-[87px] w-full'
                                    />
                                </View>
                            </View>

                            <View className='px-3 py-3'>
                                <View className='flex flex-row gap-x-3'>
                                    <Image
                                        source={require('../../../../assets/images/avatar-ahmad-fauzi.jpg')}
                                        contentFit='cover'
                                        className='size-11 rounded-full'
                                    />
                                    <View className='flex-1 gap-y-1'>
                                        <View className='flex-row items-center justify-between'>
                                            <View className='flex flex-row gap-x-2 items-center'>
                                                <Text className='font-bold text-label text-ink'>
                                                    Ahmad Fauzi
                                                </Text>
                                                <Verified
                                                    size={18}
                                                    color='#1d4ed8'
                                                />
                                            </View>
                                            <View className='flex flex-row gap-x-1 items-center '>
                                                <Star
                                                    color='#FFD250'
                                                    size={20}
                                                />
                                                <Text className='font-bold text-label text-ink'>
                                                    4.9
                                                </Text>
                                                <Text className='font-bold text-label text-ink-soft'>
                                                    (128)
                                                </Text>
                                            </View>
                                        </View>
                                        {/* pasar minggu */}
                                        <View className='flex flex-row gap-x-1 items-center'>
                                            <MapPin size={14} color='#6b6b6b' />
                                            <Text className='text-caption text-ink-soft'>
                                                Pasar Minggu
                                            </Text>
                                        </View>

                                        <View className='flex flex-row gap-x-1 items-center'>
                                            <NavigationArrow
                                                size={14}
                                                color='#6b6b6b'
                                            />
                                            <Text className='text-caption text-ink-soft'>
                                                2,1 km dari proyekmu
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                                <View className='mt-4 flex flex-row justify-between'>
                                    <Text className='text-ink-soft text-small'>
                                        Perkiraan untuk 180 m
                                    </Text>
                                    <Text className='font-bold text-label text-ink'>
                                        Rp 215-250 jt
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
