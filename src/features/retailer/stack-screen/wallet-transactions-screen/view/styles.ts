/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletTransactionsScreenStyles = StyleSheet.create({
    np_balance_row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(10),
        padding: ms(10),
        gap: ms(10),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_balance_column: {
        width: '49%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(4),
    },
    np_balance_divider: {
        width: 1,
        backgroundColor: colors.np_primary + '17',
    },
    np_balance_label: {
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    np_balance_value: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },
    np_search_bar: {
        height: ms(43),
        borderRadius: ms(13),
    },
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(20),
        gap: ms(14),
    },
    np_not_found_container: {
        marginTop: ms(-20),
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: ms(1),
    },
    np_amount: {
        color: colors.np_primary,
        fontSize: ms(13.5),
        fontFamily: fonts.Font_600,
    },
    np_subtitle_box: {
        marginTop: ms(4),
        gap: ms(2),
    },
    np_transaction_id: {
        maxWidth: ms(170),
        color: colors.np_text + '8C',
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
    },
    np_date_text: {
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9.5),
    },
});
