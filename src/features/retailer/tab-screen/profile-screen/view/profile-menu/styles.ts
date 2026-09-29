/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ProfileMenuStyles = StyleSheet.create({
    np_profile_details: {
        width: '100%',
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        overflow: 'hidden',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.07)',
    },
    np_section_heading: {
        marginBottom: ms(10),
    },
    np_profile_btn: {
        minHeight: ms(58),
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_profile_btn_container: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_menu_icon_box: {
        width: ms(36),
        height: ms(36),
        borderRadius: ms(11),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_profile_btn_text: {
        flexShrink: 1,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_profile_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
        gap: ms(10),
        marginLeft: ms(10),
    },
    np_unread_badge: {
        minWidth: ms(28),
        height: ms(24),
        paddingHorizontal: ms(7),
        borderRadius: ms(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_error + '0A',
        borderWidth: 1,
        borderColor: colors.np_error + '0D',
    },
    np_unread_badge_text: {
        color: colors.np_error,
        fontFamily: fonts.Font_700,
        fontSize: ms(11),
        lineHeight: ms(14),
        includeFontPadding: false,
        textAlign: 'center',
    },
    np_direction_box: {
        width: ms(26),
        height: ms(26),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    np_profile_line: {
        width: '100%',
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
        alignSelf: 'center',
    },
    np_denger_text: {
        color: colors.np_error,
    },
    np_denger: {
        borderColor: colors.np_error + '26',
    },
    np_denger_line: {
        backgroundColor: colors.np_error + '14',
    },
});
