import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const HistoryScreenStyles = StyleSheet.create({
    np_text: {},
    np_content_container: {
        paddingBottom: ms(50),
    },
    np_transactions_list_container: {
        flex: 1,
        marginTop: ms(20),
        paddingHorizontal: ms(16),
    },
    np_not_found_container: {
        marginTop: ms(-20),
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_toggle_box: {
        flexDirection: 'row',
        backgroundColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        borderRadius: ms(100),
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
        gap: ms(5),
        alignItems: 'center',
    },
    np_toggle_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        textAlign: 'center',
        textTransform: 'capitalize',
    },

    /**
     * List Item
     */

    np_list_right_box: {},
    np_list_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
    },
    np_icon_box: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        transform: [{ rotate: '-135deg' }],
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(3),
        backgroundColor: colors.np_text + '99',
    },
    np_icon_dot: {
        width: ms(5),
        height: ms(5),
        borderRadius: ms(100),
        backgroundColor: colors.np_text,
        marginBottom: ms(-2),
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
    np_list_title: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_list_description: {
        color: colors.np_text + '99',
        fontSize: ms(12),
        fontFamily: fonts.Font_400,
    },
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
});
