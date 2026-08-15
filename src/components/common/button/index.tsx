/**React Imports */
import { Keyboard, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Library */
import LinearGradient from 'react-native-linear-gradient';

/**Components */
import Spinner from '@comp/spinner';

/**Styles */
import { ButtonStyles as styles } from './styles';
import { colors } from '@theme';

/*Types*/
interface ButtonProps {
    title?: string;
    onPress: any;
    loading?: boolean;
    disabled?: boolean;
    height?: number;
    children?: React.ReactNode;
    isCustom?: boolean;
    topMargin?: number;
}

/**Main Export*/
const Button: React.FC<ButtonProps> = ({
    title = 'Submit',
    onPress,
    loading = false,
    disabled = false,
    height = 45,
    children,
    isCustom = false,
    topMargin = 20,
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
            style={[
                styles.np_button_wrapper,
                isDisabled && styles.np_disabled,
                { height, marginTop: topMargin },
            ]}
        >
            <LinearGradient
                colors={[colors.np_primary, colors.np_secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1.2, y: 1 }}
                style={styles.np_button}
            >
                {loading ? (
                    <Spinner
                        size={20}
                        color={colors.np_orange}
                        backgroundColor={colors.np_white}
                    />
                ) : isCustom ? (
                    children
                ) : (
                    <Text style={styles.np_text}>{title}</Text>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default Button;
