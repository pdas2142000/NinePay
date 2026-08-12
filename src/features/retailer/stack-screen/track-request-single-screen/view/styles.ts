import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const TrackRequestSingleScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_recharge_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
    np_recharge_header_box: {
        marginBottom: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_heading_accent: {
        width: ms(4),
        height: ms(28),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },
    np_heading_copy: {
        flex: 1,
    },
    np_section_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_section_caption: {
        marginTop: ms(1),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_view_all_button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(3),
        paddingLeft: ms(9),
        paddingRight: ms(6),
        paddingVertical: ms(5),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_view_all_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(9),
    },
});
