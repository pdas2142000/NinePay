import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms, spacing } from '../../../theme';

export const AuthLayoutStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        paddingHorizontal: spacing.md,
        flex: 1,
    },
    np_image_box: {
        width: ms(150),
        height: ms(100),
        marginTop: ms(35),
        alignSelf: 'center',
    },
    np_image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    np_title_container: {
        marginTop: ms(10),
    },
    np_form_wrapper: {
        flexGrow: 1,
        marginBottom: ms(15),
        marginTop: ms(30),
    },
    np_title: {
        fontFamily: haddingFonts.Font_600,
        color: colors.np_black,
        fontSize: ms(25),
        textAlign: 'center',
    },
    np_sub_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        lineHeight: ms(18),
        textAlign: 'center',
    },
    np_footer_container: {
        alignItems: 'center',
        marginVertical: ms(20),
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(5),
    },
    np_text: {
        color: colors.np_gray,
        fontSize: ms(14),
        fontFamily: fonts.Font_400,
    },
    np_link: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        textDecorationLine: 'underline',
        textDecorationColor: colors.np_primary,
    },
    np_goback_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
        alignSelf: 'center',
        marginTop: ms(15),
    },
    np_goback_link: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
        marginTop: ms(-1),
    },
});