import { SafeAreaView } from 'react-native-safe-area-context';
import {
    ArrowLeft,
    Building2,
    CircleCheck,
    CircleDot,
    HardHat,
    Lock,
    Mail,
    User,
    Check,
    EyeOff,
    ArrowRight,
} from '@/components/icons';
import { View, Text, Pressable } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { router, Link } from 'expo-router';
import { useState } from 'react';
import { InputField } from '@/components/input-field';
import { Button } from '@/components/button';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../../../firebaseConfig';

type Role = 'owner' | 'mandor';

// untuk switch card ketika aktif
function RoleCard({
    selected,
    onPress,
    icon: Icon,
    title,
    desc,
}: {
    selected: boolean;
    onPress: () => void;
    icon: LucideIcon;
    title: string;
    desc: string;
}) {
    return (
        <Pressable
            onPress={onPress}
            className={`flex flex-1 gap-y-3 rounded-3xl border-2 px-4 py-4 ${
                selected
                    ? 'border-primary bg-primary-soft'
                    : 'border-outline bg-white'
            }`}
        >
            <View className='flex flex-row items-center justify-between'>
                <View
                    className={`flex size-9 items-center justify-center rounded-xl ${selected ? 'bg-primary' : 'bg-field'}`}
                >
                    <Icon className={selected ? 'text-white' : 'text-subtle'} />
                </View>
                {selected ? (
                    <CircleCheck className='text-primary' />
                ) : (
                    <CircleDot className='text-subtle' />
                )}
            </View>
            <Text className='font-jakarta-bold text-foreground'>{title}</Text>
            <Text className='font-jakarta text-muted'>{desc}</Text>
        </Pressable>
    );
}

export default function RegisterScreen() {
    const [show, setShow] = useState(false);
    const [role, setRole] = useState<Role>('owner');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const submitRegister = () => {
        setError(null);
        if (email.trim().length === 0) {
            setError('Email tidak boleh kosong');
            return;
        }
        if (password.trim().length === 0) {
            setError('Password tidak boleh kosong');
            return;
        }
        if (email.length < 10) {
            setError('Email minimal 10 huruf');
            return;
        }
        if (password.length < 6) {
            setError('Kata Sandi minimal 6 huruf');
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log('success register: ', user);
                router.replace('/');
            })
            .catch((error) => {
                setError(error.code);
                console.log('error: ', error);
            });
    };

    return (
        <SafeAreaView>
            {/* header */}
            <View className='flex flex-row items-center gap-x-4 px-5 py-5'>
                <Pressable onPress={() => router.back()} hitSlop={8}>
                    <ArrowLeft className='size-6 text-foreground' />
                </Pressable>
                <View className='flex'>
                    <Text className='font-jakarta-bold text-lg text-foreground'>
                        Buat akun MandorKu
                    </Text>
                    <Text className='font-jakarta text-sm text-muted'>
                        Satu akun untuk semua proyekmu
                    </Text>
                </View>
            </View>

            {/* content */}
            <View className='mt-1 px-5'>
                <Text className='font-jakarta-bold uppercase text-muted'>
                    Saya mendaftar sebagai
                </Text>

                <View className='mt-5 flex flex-row gap-x-3'>
                    <RoleCard
                        selected={role === 'owner'}
                        onPress={() => setRole('owner')}
                        icon={Building2}
                        title='Owner'
                        desc='Punya lahan & dana proyek'
                    />
                    <RoleCard
                        selected={role === 'mandor'}
                        onPress={() => setRole('mandor')}
                        icon={HardHat}
                        title='Mandor'
                        desc='Mengerjakan proyek owner'
                    />
                </View>

                {/* input form */}
                <View className='mt-5 flex flex-col gap-y-4'>
                    {/* nama lengkap */}
                    <InputField
                        label='Nama lengkap'
                        icon={User}
                        placeholder='Masukkan nama lengkap anda'
                    />

                    {/* email */}
                    <InputField
                        label='Email'
                        icon={Mail}
                        value={email}
                        placeholder='Masukkan email anda'
                        onChangeText={setEmail}
                    />

                    {/* kata sandi */}
                    <InputField
                        label='Kata Sandi'
                        icon={Lock}
                        value={password}
                        placeholder='Masukkan kata sandi anda'
                        onChangeText={setPassword}
                        secureTextEntry={!show}
                        right={
                            <Pressable
                                onPress={() => setShow(!show)}
                                hitSlop={8}
                            >
                                <EyeOff className='size-[1.188rem] text-muted' />
                            </Pressable>
                        }
                    />
                </View>

                {error && (
                    <Text className='mt-4 text-red-500 font-jakarta-medium text-sm'>
                        {error}
                    </Text>
                )}

                <View className='mt-8 flex flex-row items-center gap-x-[10px]'>
                    <View className='flex size-[18px] items-center justify-center rounded-md bg-primary'>
                        <Check className='size-3 text-white' />
                    </View>
                    <Text className='flex-1 font-jakarta text-xs leading-[18px] text-muted'>
                        Saya setuju pada Syarat Layanan dan Kebijakan Privasi
                        MandorKu.
                    </Text>
                </View>

                {/* daftar sekarang */}
                <Button
                    value='Daftar Sekarang'
                    icon={ArrowRight}
                    onPress={submitRegister}
                    className='mt-10'
                />

                <View className='mt-7 flex flex-row justify-center gap-x-1'>
                    <Text className='font-jakarta text-sm text-muted'>
                        Sudah punya akun?
                    </Text>
                    <Link href='/login'>
                        <Text className='font-jakarta-bold text-sm text-primary'>
                            Masuk
                        </Text>
                    </Link>
                </View>
            </View>
        </SafeAreaView>
    );
}
