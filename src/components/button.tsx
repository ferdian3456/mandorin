import { Pressable } from 'react-native';
import { Text } from '@/components/text';

type ButtonProps = {
    value: string;
    onPress?: () => void;
    className?: string;
};

export function Button({ value, onPress, className = '' }: ButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            className={`w-full items-center justify-center rounded-field bg-primary py-3 active:bg-primary-600 ${className}`}
        >
            <Text className='text-label font-bold leading-6 text-white'>{value}</Text>
        </Pressable>
    );
}
