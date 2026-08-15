/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NotificationScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_notification_card: {
        minHeight: ms(72),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '14',
        boxShadow: 'inset 0px 0px 0px 1px rgba(107, 114, 255, 0.04)',
    },
    np_notification_card_unread: {
        backgroundColor: colors.np_primary + '08',
        borderColor: colors.np_primary + '1F',
    },
    np_notification_icon: {
        width: ms(42),
        height: ms(42),
        borderRadius: ms(13),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_notification_icon_unread: {
        backgroundColor: colors.np_white,
        borderColor: colors.np_primary + '17',
    },
    np_notification_copy: {
        flex: 1,
        minWidth: 0,
    },
    np_notification_title_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_notification_title: {
        flex: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        textTransform: 'capitalize',
    },
    np_notification_title_unread: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
    },
    np_notification_time: {
        color: colors.np_text + '66',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_notification_message: {
        marginTop: ms(4),
        color: colors.np_text + '8A',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        lineHeight: ms(15),
    },
    np_notification_state: {
        width: ms(16),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_swipe_action: {
        paddingLeft: ms(8),
    },
    np_modal_content: {
        padding: ms(16),
        gap: ms(10),
    },
    np_date: {
        alignSelf: 'flex-start',
        paddingHorizontal: ms(9),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '0A',
        fontSize: ms(10),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
    },
    np_modal_desc: {
        fontSize: ms(13),
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        lineHeight: ms(20),
    },
    np_children_box: {
        flexDirection: 'row',
        backgroundColor: colors.np_primary + '08',
        borderColor: colors.np_primary + '12',
        borderWidth: 1,
        borderRadius: ms(100),
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        gap: ms(5),
        alignItems: 'center',
    },
    np_clear: {
        backgroundColor: colors.np_error + '1A',
        borderColor: colors.np_error + '0D',
    },
    np_children_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        textAlign: 'center',
        textTransform: 'capitalize',
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
});
