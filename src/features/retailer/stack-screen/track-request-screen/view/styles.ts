/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const TrackRequestScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_content_wrapper: {
        gap: ms(12),
    },
    np_request_card: {
        minHeight: ms(76),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_icon_box: {
        width: ms(44),
        height: ms(44),
        borderRadius: ms(13),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_request_copy: {
        flex: 1,
        minWidth: 0,
    },
    np_title_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    np_file_name_text: {
        flexShrink: 1,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
    },
    np_type_badge: {
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
    },
    np_type_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(7.5),
        letterSpacing: ms(0.25),
    },
    np_file_size_text: {
        marginTop: ms(4),
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(14),
        color: colors.np_text + '80',
    },
    np_direction_box: {
        width: ms(28),
        height: ms(28),
        borderRadius: ms(10),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
});
