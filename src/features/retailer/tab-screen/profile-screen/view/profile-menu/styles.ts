import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const ProfileMenuStyles = StyleSheet.create({
    np_profile_details: {
        width: '100%',
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        overflow: 'hidden',
        shadowColor: colors.np_primary_dark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
        elevation: 2,
    },
    np_section_heading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(10),
    },
    np_heading_accent: {
        width: ms(4),
        height: ms(18),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },
    np_profile_details_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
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
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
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
