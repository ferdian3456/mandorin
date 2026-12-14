import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = {
    children: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    scroll?: boolean;
    className?: string;
};

export function Screen({
    children,
    header,
    footer,
    scroll = false,
    className = '',
}: ScreenProps) {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            {header}
            {scroll ? (
                <ScrollView
                    className='flex-1'
                    contentContainerClassName={`px-gutter ${className}`}
                    keyboardShouldPersistTaps='handled'
                >
                    {children}
                </ScrollView>
            ) : (
                <View className={`flex-1 px-gutter ${className}`}>
                    {children}
                </View>
            )}
            {/* button dibawah */}
            {footer ? (
                <View className='px-gutter pb-4 pt-3'>{footer}</View>
            ) : null}
        </SafeAreaView>
    );
}
