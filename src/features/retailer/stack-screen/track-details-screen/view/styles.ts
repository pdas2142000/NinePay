/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const TrackDetailsScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_content_wrapper: {
        gap: ms(20),
    },
    np_bharat_connect_logo: {
        width: ms(96),
        height: ms(35),
    },
    np_info_container: {
        gap: ms(12),
        padding: ms(14),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_header_box: {
        marginBottom: ms(2),
    },
    np_no_attachment: {
        backgroundColor: colors.np_primary + '05',
        borderRadius: ms(14),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(14),
        gap: ms(5),
        alignItems: 'center',
    },
    np_no_attachment_anim: {
        width: ms(40),
        height: ms(40),
        overflow: 'hidden',
    },
    np_no_attachment_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        color: colors.np_text + '99',
        textAlign: 'center',
        paddingBottom: ms(5),
    },
    np_draft_wrapper: {
        marginTop: ms(20),
        padding: ms(12),
        gap: ms(12),
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        backgroundColor: colors.np_white,
    },
    np_draft_action: {
        marginTop: ms(2),
    },

    /**List data style */
    np_list_box: {
        flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_file_name_box: {
        flex: 1,
        minWidth: 0,
        flexShrink: 1,
    },
    np_file_name_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_text,
    },
    np_file_size_text: {
        fontFamily: fonts.Font_500,
        marginTop: ms(3),
        fontSize: ms(9),
        color: colors.np_text + '80',
    },

    /**Recharge details */
    np_status_container: {
        minHeight: ms(68),
        backgroundColor: colors.np_primary + '06',
        borderRadius: ms(16),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        paddingHorizontal: ms(14),
        paddingVertical: ms(12),
        gap: ms(5),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_status_badge_box: {
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    np_status_date: {
        flexShrink: 0,
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_text + '80',
        textTransform: 'capitalize',
        textAlign: 'right',
    },
    np_wrapper_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
        flex: 1,
    },
    np_attachment_card: {
        minHeight: ms(62),
        paddingHorizontal: ms(11),
        paddingVertical: ms(9),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderRadius: ms(13),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_attachment_icon: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(11),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_direction_box: {
        width: ms(27),
        height: ms(27),
        borderRadius: ms(9),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
});
