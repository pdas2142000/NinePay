/**React Imports */
import React, { useEffect } from 'react';
import { Text, TouchableOpacity } from 'react-native';

/**Library */
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

/**Styles */
import { ToggleSwitchStyles as styles } from './styles';
import { colors } from '@theme';

/**Types */
interface ToggleSwitchProps {
    isActive: boolean;
    onToggle: (value: boolean) => void;
    nagativeText: string;
    positiveText: string;
    toggleColor: string;
    disabled?: boolean;
}

/**Main Export */
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
    isActive,
    onToggle,
    nagativeText,
    positiveText,
    toggleColor,
    disabled = false,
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
            activeOpacity={disabled ? 1 : 0.8}
            disabled={disabled}
            onPress={() => onToggle(!isActive)}
            style={[
                styles.switchContainer,
                disabled && { opacity: 0.55 },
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
