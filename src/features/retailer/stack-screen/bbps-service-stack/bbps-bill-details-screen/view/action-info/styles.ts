/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ActionInfoStyles = StyleSheet.create({
    np_confirmation_content: {
        gap: ms(14),
        padding: ms(16),
    },
    np_confirmation_amount_box: {
        alignItems: 'center',
        padding: ms(18),
        borderRadius: ms(16),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_confirmation_label: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    np_confirmation_amount: {
        marginTop: ms(3),
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
        fontSize: ms(25),
    },
    np_rows: {
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.np_primary + '0A',
        borderRadius: ms(14),
    },
    np_detail_row: {
        minHeight: ms(46),
        paddingHorizontal: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(16),
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0A',
    },
    np_last_row: {
        borderBottomWidth: 0,
    },
    np_detail_label: {
        flex: 1,
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    np_detail_value: {
        flex: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        textAlign: 'right',
    },
    np_confirmation_wallet_card: {
        backgroundColor: colors.np_white,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.07)',
    },
    np_confirmation_wallet_amount: {
        color: colors.np_orange,
        fontFamily: fonts.Font_700,
        fontSize: ms(15),
        textAlign: 'right',
    },
});
