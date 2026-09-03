/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletHistoryScreenStyles = StyleSheet.create({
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
    np_type_badge: {
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
        borderRadius: ms(20),
    },
    np_type_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(9),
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
