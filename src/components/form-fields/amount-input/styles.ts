/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const AmountInputFormStyles = StyleSheet.create({
    amountWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        overflow: 'hidden',
        borderRadius: ms(15),
        paddingHorizontal: ms(10),
        borderStyle: 'solid',
    },
    input: {
        flex: 1,
        fontSize: ms(27),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    errorText: {
        color: colors.np_error,
    },
    np_error: {
        borderColor: colors.np_error + '80',
        borderStyle: 'dashed',
        backgroundColor: colors.np_error + '12',
    },
});
