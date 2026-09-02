/** Styles */
import { StyleSheet } from 'react-native';
import { colors, fonts, headingFonts, ms } from '@theme';

/** Main Export */
export const TermsAndConditionsStyles = StyleSheet.create({
    np_container: {
        backgroundColor: colors.np_white,
        paddingHorizontal: ms(16),
        paddingTop: ms(4),
        paddingBottom: ms(16),
    },
    np_summary_card: {
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
        marginTop: ms(10),
    },
    np_summary_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        marginBottom: ms(12),
    },
    np_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '0D',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_heading_box: {
        flex: 1,
    },
    np_title: {
        fontSize: ms(16),
        lineHeight: ms(21),
        fontFamily: headingFonts.Font_600,
        color: colors.np_primary,
    },
    np_subtitle: {
        marginTop: ms(2),
        fontSize: ms(11),
        lineHeight: ms(15),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
    },
    np_summary_text: {
        fontSize: ms(12.5),
        lineHeight: ms(19),
        color: colors.np_text,
        fontFamily: fonts.Font_400,
        marginBottom: ms(10),
    },
    np_read_more_button: {
        minHeight: ms(42),
        marginTop: ms(2),
        paddingHorizontal: ms(13),
        borderRadius: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '14',
    },
    np_read_more_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_primary,
    },
    np_pressed: {
        opacity: 0.72,
    },
    np_info_box: {
        marginTop: ms(14),
    },
    np_info_footer_box: {
        backgroundColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_info_text_box: {
        flex: 1,
    },
    np_info_footer_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_primary,
        lineHeight: ms(16),
    },
    np_link_text: {
        fontFamily: fonts.Font_700,
        color: colors.np_orange,
    },
});
