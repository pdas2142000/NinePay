/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

/** Main Export */
export const VerifyOTPScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
        gap: ms(16),
    },
    np_container_wrapper: {
        gap: ms(16),
    },
    np_content_header: {
        marginTop: ms(5),
        gap: ms(2),
    },
    np_header_text: {
        color: colors.np_black,
        fontFamily: headingFonts.Font_600,
        fontSize: ms(23),
    },
    np_sub_header_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        lineHeight: ms(18),
    },
    np_form_wrapper: {
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_button_wrapper: {
        width: '100%',
        marginTop: ms(24),
        gap: ms(12),
    },
    np_otp_help_card: {
        marginTop: 'auto',
        padding: ms(12),
        borderRadius: ms(16),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        gap: ms(10),
    },
    np_otp_help_title: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        marginBottom: ms(2),
    },
    np_otp_help_point_row: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_otp_help_point_text: {
        flex: 1,
        color: colors.np_text + 'B3',
        fontFamily: fonts.Font_500,
        fontSize: ms(12.5),
        lineHeight: ms(17),
        marginTop: ms(-4),
    },
});
