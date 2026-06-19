import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

export const TermsAndConditionsStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        flex: 1,
        backgroundColor: colors.np_white,
        paddingBottom: ms(10),
    },
    np_pdf: {
        flex: 1,
        width: '100%',
        minHeight: ms(400),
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
    np_checkbox_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
        paddingTop: ms(10),
    },
    np_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        flexShrink: 1,
    },
    np_checkbox: {
        width: ms(18),
        height: ms(18),
        borderWidth: 1.5,
        borderColor: colors.np_gray + '47',
        borderRadius: ms(4),
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_checked_box: {
        flexDirection: 'row',
        gap: ms(10),
        alignItems: 'center',
    },
});
