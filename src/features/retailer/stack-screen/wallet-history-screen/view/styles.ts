import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const WalletHistoryScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
        gap: ms(15),
    },
    np_not_found_container: {
        marginTop: ms(-20),
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_list_right_box: {},
    np_amount_box_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: ms(5),
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    np_amount: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_issue_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(3),
    },
    np_issue_date_time: {
        color: colors.np_text + '99',
        fontSize: ms(10),
        fontFamily: fonts.Font_600,
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(3),
        backgroundColor: colors.np_text + '99',
    },
});
