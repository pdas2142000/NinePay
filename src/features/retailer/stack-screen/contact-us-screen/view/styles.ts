/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ContactUsScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_list_box: {
        gap: ms(12),
    },
    np_list_item_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(12),
        paddingVertical: ms(10),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
    },
    np_file_name_box: {
        flex: 1,
        gap: ms(2),
    },
    np_file_name_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },
    np_file_size_text: {
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    np_contact_card: {
        minHeight: ms(84),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_contact_icon: {
        width: ms(46),
        height: ms(46),
        borderRadius: ms(14),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_contact_icon_whatsapp: {
        backgroundColor: colors.np_green + '08',
        borderColor: colors.np_green + '12',
    },
    np_contact_copy: {
        flex: 1,
        minWidth: 0,
    },
    np_contact_title_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    np_contact_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    np_channel_badge: {
        paddingHorizontal: ms(6),
        paddingVertical: ms(2),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
    },
    np_channel_badge_whatsapp: {
        backgroundColor: colors.np_green + '08',
    },
    np_channel_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(7),
        letterSpacing: ms(0.25),
    },
    np_channel_text_whatsapp: {
        color: colors.np_green,
    },
    np_contact_value: {
        marginTop: ms(3),
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_contact_hint: {
        marginTop: ms(2),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_direction_box: {
        width: ms(28),
        height: ms(28),
        borderRadius: ms(10),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    np_security_note: {
        marginTop: ms(22),
    },
});
