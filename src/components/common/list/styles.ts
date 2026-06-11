import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const ListStyles = StyleSheet.create({
    np_container: {
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(5),
    },
    np_list_left_box: {
        gap: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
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
