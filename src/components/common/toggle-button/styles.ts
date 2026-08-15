/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ToggleButtonStyles = StyleSheet.create({
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        borderRadius: ms(100),
        padding: ms(5),
        gap: ms(7),
    },
    toggleButton: {
        flex: 1,
        paddingVertical: ms(10),
        alignItems: 'center',
        borderRadius: ms(100),
        backgroundColor: colors.np_text + '0D',
    },
    activeButton: {
        backgroundColor: colors.np_primary,
    },
    buttonText: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        textAlign: 'center',
    },
    activeText: {
        color: colors.np_white,
    },
});
