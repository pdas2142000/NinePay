import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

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
    np_list_content: {
        flex: 1,
        gap: ms(8),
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
    np_more_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: ms(1),
        borderTopColor: colors.np_primary + '0D',
        paddingTop: ms(7),
    },
    np_more_info_text: {
        color: colors.np_primary,
        fontSize: ms(11),
        fontFamily: fonts.Font_600,
    },
});
