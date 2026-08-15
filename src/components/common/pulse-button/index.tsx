/**React Imports */
import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

/**Components */
import Pulse from '@comp/pulse';

/**Styles */
import { colors, fonts, ms } from '@theme';

interface PulseButtonProps {
    value: string;
    color: string;
    size?: number;
    children?: React.ReactNode;
}

const PulseButton: React.FC<PulseButtonProps> = ({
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

export default PulseButton;

const styles = StyleSheet.create({
    np_status_container: {
        borderRadius: ms(100),
        paddingVertical: ms(6),
        paddingHorizontal: ms(10),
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
