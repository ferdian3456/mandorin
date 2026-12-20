import { AppBar } from '@/components/appbar';
import { Button } from '@/components/button';
import { HardHat, House } from '@/components/icons';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { applyApiErrors } from '@/lib/applyApiErrors';
import { saveTokens } from '@/lib/token';
import { Role, selectRole } from '@/services/auth';

const ROLE_LABEL: Record<Role, string> = {
    owner: 'pemilik rumah',
    foreman: 'mandor',
};

export default function SelectRole() {
    const { sessionId, fullname } = useLocalSearchParams<{
        sessionId: string;
        fullname?: string;
    }>();

    const [role, setRole] = useState<Role>('owner');
    const [submitting, setSubmitting] = useState(false);

    const backToRegister = () => router.replace('/register');

    async function submit() {
        if (submitting) return;
        setSubmitting(true);
        try {
            const res = await selectRole(sessionId, role);
            await saveTokens(res.accessToken, res.refreshToken);
            router.replace('/owner/home');
        } catch (e) {
            applyApiErrors(e, {
                fields: [],
                setFieldError: () => {},
                actions: {
                    'sessionId.NOT_FOUND': backToRegister,
                    'sessionId.INVALID_FORMAT': backToRegister,
                    'sessionId.REQUIRED': backToRegister,
                    'sessionId.INVALID_STEP': backToRegister,
                    'email.ALREADY_EXISTS': () => router.replace('/login'),
                },
            });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Screen
            header={<AppBar />}
            footer={
                <Button
                    value={
                        submitting
                            ? 'Memproses...'
                            : `Lanjut sebagai ${ROLE_LABEL[role]}`
                    }
                    className={`mb-3 ${submitting ? 'opacity-60' : ''}`}
                    onPress={submit}
                />
            }
        >
            <Text className='mt-6 text-display font-bold text-ink'>
                Kamu pakai Mandorku sebagai apa?
            </Text>
            <Text className='mt-2 text-body text-ink-soft '>
                {fullname ? `Halo, ${fullname}. ` : 'Halo. '}Pilihan ini bisa
                kamu ganti nanti.
            </Text>

            <View className='mt-5 flex-row rounded-sheet bg-surface p-1 '>
                <Pressable
                    onPress={() => setRole('owner')}
                    className={`h-[45px] flex-1 flex-row items-center justify-center gap-x-2 rounded-card ${role === 'owner' ? 'bg-primary-600' : ''}`}
                >
                    <House
                        size={20}
                        color={role === 'owner' ? '#FFFFFF' : '#6B6B6B'}
                    />
                    <Text
                        className={`text-body font-semibold ${role === 'owner' ? 'text-white' : 'text-ink-soft'}`}
                    >
                        Pemilik rumah
                    </Text>
                </Pressable>

                <Pressable
                    onPress={() => setRole('foreman')}
                    className={`h-[45px] flex-1 flex-row items-center justify-center gap-x-2 rounded-card ${role === 'foreman' ? 'bg-primary-600' : ''}`}
                >
                    <HardHat
                        size={20}
                        color={role === 'foreman' ? '#FFFFFF' : '#6B6B6B'}
                    />
                    <Text
                        className={`text-body font-semibold ${role === 'foreman' ? 'text-white' : 'text-ink-soft'}`}
                    >
                        Mandor
                    </Text>
                </Pressable>
            </View>

            {/* owner */}
            {role === 'owner' ? (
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
