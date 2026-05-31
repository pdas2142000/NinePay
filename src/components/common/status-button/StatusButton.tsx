/**React Imports */
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/*Local Import*/
import { StatusButtonStyles as styles } from './styles';
import { ms } from '../../../theme';

/**Types*/
interface StatusButtonProps {
    onPress: () => void;
    Color: string;
    textColor?: string;
    text: string;
    loading?: boolean;
    isDesabled?: boolean;
}

/*Main export*/
const StatusButton: React.FC<StatusButtonProps> = ({
    onPress,
    Color,
    textColor,
    text,
    loading,
    isDesabled,
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            style={[
                styles.np_status_button,
                {
                    backgroundColor: Color,
                    borderColor: Color,
                },
            ]}
            onPress={onPress}
            disabled={isDesabled}
        >
            {loading ? (
                <ActivityIndicator size={ms(20)} color={textColor} />
            ) : (
                <Text style={[styles.np_back_text, { color: textColor }]}>
                    {text || 'Back'}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default StatusButton;
