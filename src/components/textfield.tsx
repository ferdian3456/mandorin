import { Eye, EyeSlash } from '@/components/icons';
import { useEffect, useState } from 'react';
import { View, Text, TextInput, TextInputProps, Pressable } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

const INK_SOFT = '#6B6B6B';

// shake: gelombang sinus yang meredam
const SHAKE_DISTANCE = 4; // px, simpangan terjauh
const SHAKE_CYCLES = 2; // jumlah ayunan kiri-kanan
const SHAKE_DURATION = 500; // ms

type TextFieldProps = TextInputProps & {
    label: string;
    error?: string;
    password?: boolean;
    shakeKey?: number; // isi dengan submitCount dari useForm
};

export function TextField({
    label,
    error,
    className = '',
    password = false,
    shakeKey = 0,
    onFocus,
    onBlur,
    ...props
}: TextFieldProps) {
    const [focused, setFocused] = useState(false);
    const [hidden, setHidden] = useState(true);
    const progress = useSharedValue(1);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (shakeKey === 0 || !error || reducedMotion) return;
        progress.set(
            withSequence(
                withTiming(0, { duration: 0 }),
                withTiming(1, {
                    duration: SHAKE_DURATION,
                    easing: Easing.linear,
                }),
            ),
        );
        // sengaja hanya bergantung pada shakeKey: getar hanya saat submit
    }, [shakeKey]);

    const shakeStyle = useAnimatedStyle(() => {
        const p = progress.get();
        const wave = Math.sin(p * Math.PI * 2 * SHAKE_CYCLES);
        const decay = 1 - p;
        return { transform: [{ translateX: wave * decay * SHAKE_DISTANCE }] };
    });

    const border = error
        ? 'border-danger'
        : focused
          ? 'border-primary'
          : 'border-line';

    return (
        <View className={className}>
            <Text className='mb-2 text-caption font-bold text-ink-soft'>
                {label}
            </Text>
            <Animated.View
                style={shakeStyle}
                className={`flex-row items-center rounded-field border-1.5 bg-white px-4 ${border}`}
            >
                <TextInput
                    placeholderTextColor={INK_SOFT}
                    selectionColor='#E4572E'
                    className='flex-1 py-2.5 font-regular text-body text-ink'
                    {...props}
                    secureTextEntry={password && hidden}
                    onFocus={(e) => {
                        setFocused(true);
                        onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setFocused(false);
                        onBlur?.(e);
                    }}
                />
                {password ? (
                    <Pressable onPress={() => setHidden(!hidden)} hitSlop={8}>
                        {hidden ? (
                            <Eye color={INK_SOFT} />
                        ) : (
                            <EyeSlash color={INK_SOFT} />
                        )}
                    </Pressable>
                ) : null}
            </Animated.View>

            {error ? (
                <Text className='mt-1 text-caption font-semibold text-danger'>
                    {error}
                </Text>
            ) : null}
        </View>
    );
}
