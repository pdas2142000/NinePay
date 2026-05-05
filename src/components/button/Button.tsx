import { Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import { ButtonStyles as styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    loading = false,
    disabled = false,
}) => {
    const isDisabled = disabled || loading;
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={isDisabled}
            style={[styles.np_button_wrapper, isDisabled && styles.np_disabled]}
        >
            <LinearGradient
                colors={['#2F3790', '#41489A', '#2A3285']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1.2, y: 1 }}
                style={styles.np_button}
            >
                {loading ? (
                    <ActivityIndicator color={colors.np_white} />
                ) : (
                    <Text style={styles.np_text}>{title}</Text>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default Button;
