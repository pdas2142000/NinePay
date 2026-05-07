/**React Imports */
import { Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';

/*Local Import*/
import { ButtonStyles as styles } from './styles';
import { colors } from '../../theme';

/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';

/*Types*/
interface ButtonProps {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
}

/**Main Export*/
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
                colors={[colors.np_primary, colors.np_secondary]}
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
