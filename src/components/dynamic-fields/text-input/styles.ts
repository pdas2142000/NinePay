/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const DynamicTextInputStyles = StyleSheet.create({
    np_container: {
        gap: ms(7),
        marginBottom: ms(15),
    },
    np_label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
    },
    np_required: {
        color: colors.np_error,
    },
    np_input_wrapper: {
        minHeight: ms(45),
        justifyContent: 'center',
        paddingHorizontal: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '08',
    },
    np_input_error: {
        borderColor: colors.np_error,
        borderStyle: 'dashed',
        backgroundColor: colors.np_error + '12',
    },
    np_input: {
        padding: 0,
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
    },
    np_error: {
        color: colors.np_error,
        fontSize: ms(12),
        marginTop: ms(-2.5),
        fontFamily: fonts.Font_500,
    },
});
