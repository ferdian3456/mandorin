import { Stack } from 'expo-router';
import '../../global.css';
import { cssInterop } from 'nativewind';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import {
    useFonts,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import * as SplashScreen from 'expo-splash-screen';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from '@/lib/auth';

// biar bisa styling pake nativewind
cssInterop(Image, { className: 'style' });
cssInterop(LinearGradient, { className: 'style' });

// matikan dulu auto hide splash screen untuk load font dlu
SplashScreen.preventAutoHideAsync();

function RootNavigator() {
    const { token, loading } = useAuth();
    const [fontsLoaded, fontError] = useFonts({
        PlusJakartaSans_400Regular,
        PlusJakartaSans_500Medium,
        PlusJakartaSans_600SemiBold,
        PlusJakartaSans_700Bold,
        PlusJakartaSans_800ExtraBold,
    });

    const ready = !loading && (fontsLoaded || !!fontError);

    useEffect(() => {
        // kalau sudah diload maka baru dihide splash screenya
        if (ready) SplashScreen.hideAsync();
    }, [ready]);

    if (!ready) return null;

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#FFFFFF' },
            }}
        >
            <Stack.Protected guard={!token}>
                <Stack.Screen name='(auth)' />
            </Stack.Protected>
            <Stack.Protected guard={!!token}>
                <Stack.Screen name='owner' />
                <Stack.Screen name='mandor' />
            </Stack.Protected>
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootNavigator />
            <Toast />
        </AuthProvider>
    );
}
