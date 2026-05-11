import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

export const TermsAndConditionsStyles = StyleSheet.create({
    np_container: {
        flex: 1,
    },
    np_heading: {
        fontSize: ms(15),
        fontFamily: haddingFonts.Font_600,
        marginTop: ms(14),
        marginBottom: ms(6),
        color: colors.np_text,
    },
    np_paragraph: {
        fontSize: ms(13),
        lineHeight: ms(22),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
    },
    np_footer_wrapper: {
        marginBottom: ms(20),
    },
});
