import { Text as RNText, TextProps } from 'react-native';

// RN Text tidak otomatis pakai font Jakarta, jadi dipasang di sini.
// Kalau className sudah berisi font-* (medium, bold, dst), bawaannya tidak dipasang
// karena font-regular selalu menang atas font-bold di urutan aturan NativeWind.
export function Text({ className = '', ...props }: TextProps) {
    const font = className.includes('font-') ? '' : 'font-regular';
    return <RNText className={`${font} ${className}`} {...props} />;
}
