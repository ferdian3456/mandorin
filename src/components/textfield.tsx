import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';

type TextFieldProps = {
    label: string;
    error?: string;
    className?: string;
};

export function TextField({
    label,
    error,
    className = '',
    ...props
}: TextFieldProps) {
    const [focused, setFocused] = useState(false);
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
            <TextInput
                placeholderTextColor='#6B6B6B'
                selectionColor='#E4572E'
                className={`rounded-field border-1.5 bg-white px-4 py-2.5 font-regular text-body text-ink ${border}`}
                {...props}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
            {error ? (
                <Text className='mt-1 text-small text-danger'>{error}</Text>
            ) : null}
        </View>
    );
}
