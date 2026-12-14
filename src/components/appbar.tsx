import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft } from '@/components/icons';
import { Text } from '@/components/text';

type AppBarProps = {
    title?: string;
    className?: string;
    border?: boolean;
};

export function AppBar({ title, className = '', border }: AppBarProps) {
    return (
        <View
            className={`mt-4 h-10 flex-row items-center justify-center px-gutter ${className}`}
        >
            <Pressable
                onPress={() =>
                    router.canGoBack()
                        ? router.back()
                        : router.replace('/welcome')
                }
                hitSlop={12}
                className={`absolute left-gutter ${border ? 'size-10 items-center justify-center rounded-full border border-line bg-white' : ''}`}
            >
                <ArrowLeft size={border ? 20 : 24} />
            </Pressable>

            {/* judul yang ditengah */}
            {title ? (
                <Text
                    numberOfLines={1}
                    className='mx-14 text-subtitle font-bold text-ink'
                >
                    {title}
                </Text>
            ) : null}
        </View>
    );
}
