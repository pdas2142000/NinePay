/** React Imports */
import { StyleSheet } from 'react-native';

/** Styles */
import { colors, fonts, ms } from '@theme';

export const AddBankAccountScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_placeholder_box: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        padding: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: ms(120),
    },
    np_placeholder_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        color: colors.np_text,
    },
});
