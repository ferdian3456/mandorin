import { Eye, EyeSlash } from '@/components/icons';
import { useEffect, useState } from 'react';
import { View, Text, TextInput, TextInputProps, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { useShake } from '@/hooks/useShake';

const INK_SOFT = '#6B6B6B';

type TextFieldProps = TextInputProps & {
    label: string;
    error?: string;
    password?: boolean;
    shakeKey?: number;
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
    const { shake, shakeStyle } = useShake();

    useEffect(() => {
        if (shakeKey > 0 && error) shake();
    }, [shakeKey]);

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
                <Text className='mt-1 text-small text-danger'>{error}</Text>
            ) : null}
        </View>
    );
}
