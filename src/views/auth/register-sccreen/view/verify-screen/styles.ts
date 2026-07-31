/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, haddingFonts, ms } from '../../../../../theme';

/** Main Export */
export const VerifyScreenstyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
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
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(24),
    },
    np_sub_header_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        lineHeight: ms(18),
    },
    np_form_wrapper: {
        flexGrow: 1,
        paddingTop: ms(20),
    },
    np_security_badge_wrapper: {
        gap: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: ms(10),
    },
    np_security_badge_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        flex: 1,
    },
});