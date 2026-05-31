/**React Imports */
import React, { useEffect } from 'react';
import { Text, TouchableOpacity } from 'react-native';

/**Local Import */
import { ToggleSwitchStyles as styles } from './styles';
import { colors } from '../../../theme';

/**Liabary */
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

/**Types */
interface ToggleSwitchProps {
    isActive: boolean;
    onToggle: (value: boolean) => void;
    nagativeText: string;
    positiveText: string;
    toggleColor: string;
}

/**Main Export */
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
    isActive,
    onToggle,
    nagativeText,
    positiveText,
    toggleColor,
}) => {
    /**
     * Shared Animation Value
     * 0 = OFF
     * 1 = ON
     */
    const progress = useSharedValue(isActive ? 1 : 0);

    /**
     * Run animation when toggle changes
     */
    useEffect(() => {
        progress.value = withTiming(isActive ? 1 : 0, {
            duration: 200,
        });
    }, [isActive, progress]);

    /**
     * Animated Thumb Style
     */
    const animatedThumbStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(progress.value, [0, 1], [3, 37]),
                },
            ],
        };
    });

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onToggle(!isActive)}
            style={[
                styles.switchContainer,
                isActive
                    ? {
                          borderColor: toggleColor + '33',
                          backgroundColor: toggleColor + '33',
                      }
                    : styles.switchInactive,
            ]}
        >
            {/* ON Text */}
            {isActive && (
                <Text style={[styles.sideText, { left: 8 }]}>
                    {positiveText}
                </Text>
            )}

            {/* Animated Thumb */}
            <Animated.View
                style={[
                    styles.thumb,
                    animatedThumbStyle,
                    {
                        backgroundColor: isActive
                            ? toggleColor
                            : colors.np_text + '1A',
                    },
                ]}
            />

            {/* OFF Text */}
            {!isActive && (
                <Text style={[styles.sideText, { right: 6 }]}>
                    {nagativeText}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default ToggleSwitch;
