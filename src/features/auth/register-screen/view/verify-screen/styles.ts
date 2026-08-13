/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

/** Main Export */
export const VerifyScreenstyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_container_wrapper: {
        flex: 1,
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
        flexGrow: 1,
        gap: ms(2),
        marginTop: ms(16),
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_privacy_notice: {
        marginTop: ms(12),
    },
});
