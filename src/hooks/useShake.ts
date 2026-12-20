import { useCallback } from 'react';
import {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

const SHAKE_DISTANCE = 4;
const SHAKE_CYCLES = 2;
const SHAKE_DURATION = 500;

export function useShake() {
    const progress = useSharedValue(1);
    const reducedMotion = useReducedMotion();

    const shake = useCallback(() => {
        if (reducedMotion) return;
        progress.set(
            withSequence(
                withTiming(0, { duration: 0 }),
                withTiming(1, {
                    duration: SHAKE_DURATION,
                    easing: Easing.linear,
                }),
            ),
        );
    }, [reducedMotion]);

    const shakeStyle = useAnimatedStyle(() => {
        const p = progress.get();
        const wave = Math.sin(p * Math.PI * 2 * SHAKE_CYCLES);
        return {
            transform: [{ translateX: wave * (1 - p) * SHAKE_DISTANCE }],
        };
    });

    return { shake, shakeStyle };
}
