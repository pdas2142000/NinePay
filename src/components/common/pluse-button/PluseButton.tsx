import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Pulse from '@comp/pluse/Pluse';
import { colors, fonts, ms } from '../../../theme';
interface PluseButtonProps {
    value: string;
    color: string;
    size?: number;
    children?: React.ReactNode;
}

const PluseButton: React.FC<PluseButtonProps> = ({
    value,
    color,
    size = 7,
    children,
}) => {
    return (
        <View
            style={[
                styles.np_status_container,
                { borderColor: color + '80', backgroundColor: color + '33' },
            ]}
        >
            <Pulse size={size} color={color} />
            <Text style={[styles.np_status_text, { color }]}>{value}</Text>
            {children}
        </View>
    );
};

export default PluseButton;

const styles = StyleSheet.create({
    np_status_container: {
        borderRadius: ms(100),
        paddingVertical: ms(6),
        paddingHorizontal: ms(12),
        flexDirection: 'row',
        gap: ms(8),
        alignItems: 'center',
        borderWidth: ms(1),
    },
    np_status_text: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        textTransform: 'capitalize',
    },
});
