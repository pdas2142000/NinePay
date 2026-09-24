/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const DepositAmountFormStyles = StyleSheet.create({
    np_deposit_form: {
        padding: ms(12),
        gap: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_deposit_form_embedded: {
        padding: 0,
        borderWidth: 0,
        borderRadius: 0,
        backgroundColor: 'transparent',
        boxShadow: 'none',
    },
    np_label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
    },
    np_amount_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ms(10),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderRadius: ms(15),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },
    np_input: {
        flex: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(27),
        minWidth: 0,
        paddingVertical: ms(12),
        fontVariant: ['tabular-nums'],
    },
    np_input_large_amount: { fontSize: ms(22) },
    np_error: {
        borderColor: colors.np_error + '80',
        borderStyle: 'dashed',
        backgroundColor: colors.np_error + '12',
    },
    np_helper_text: {
        paddingHorizontal: ms(2),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
        lineHeight: ms(15),
    },
    np_amount_in_words_container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ms(10),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderRadius: ms(15),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },
    np_amount_in_words: {
        paddingVertical: ms(4),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        lineHeight: ms(16),
        textAlign: 'center',
        flex: 1,
    },
    np_helper_error: {
        color: colors.np_error,
    },
    np_quick_choice_section: {
        gap: ms(8),
    },
    np_quick_choice_label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
    },
    np_quick_amounts: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_quick_amount_card: {
        flex: 1,
        height: ms(35),
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(3),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
    },
    np_quick_amount_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
        fontSize: ms(12),
    },
});
