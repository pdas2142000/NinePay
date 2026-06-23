/**React Imports */
import { Keyboard, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { ButtonStyles as styles } from './styles';
import { colors } from '../../../theme';

/** Liabary*/
import LinearGradient from 'react-native-linear-gradient';
import Spinner from '../spinner/Spinner';

/*Types*/
interface ButtonProps {
    title: string;
    onPress: any;
    loading?: boolean;
    disabled?: boolean;
    height?: number;
}

/**Main Export*/
const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    height = 45,
}) => {
    const isDisabled = disabled || loading;

    const handlePress = () => {
        Keyboard.dismiss();
        setTimeout(() => {
            onPress?.();
        }, 100);
    };

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={handlePress}
            disabled={isDisabled}
            style={[styles.np_button_wrapper, isDisabled && styles.np_disabled, { height }]}
        >
            <LinearGradient
                colors={[colors.np_primary, colors.np_secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1.2, y: 1 }}
                style={styles.np_button}
            >
                {loading ? (
                    <Spinner
                        color={colors.np_orange}
                        backgroundColor={colors.np_white}
                    />
                ) : (
                    <Text style={styles.np_text}>{title}</Text>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default Button;
