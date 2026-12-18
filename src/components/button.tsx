import { Pressable } from 'react-native';
import { Text } from '@/components/text';
import { ReactNode } from 'react';

type ButtonProps = {
    value: string;
    onPress?: () => void;
    className?: string;
    icon?: ReactNode;
    variant?: 'primary' | 'outline';
};

const VARIANT = {
    primary: {
        box: 'bg-primary py-3 active:bg-primary-600',
        text: 'text-white',
    },
    outline: {
        box: 'border-2 border-line bg-white py-3 active:bg-surface',
        text: 'text-ink',
    },
};

export function Button({
    value,
    onPress,
    className = '',
    icon,
    variant = 'primary',
}: ButtonProps) {
    const v = VARIANT[variant];
    return (
        <Pressable
            onPress={onPress}
            className={`w-full  flex-row items-center justify-center gap-3 rounded-field ${v.box} ${className}`}
        >
            {icon}
            <Text className={`text-label font-bold leading-6 ${v.text}`}>
                {value}
            </Text>
        </Pressable>
    );
}
