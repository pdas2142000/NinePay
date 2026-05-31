import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

export const ThankYouScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        padding: ms(16),
    },
    np_content: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_anim_box: {
        width: ms(200),
        height: ms(200),
        overflow: 'hidden',
        // backgroundColor: 'red',
    },
    np_animation: {
        width: '100%',
        height: '100%',
    },
    np_text_box: {
        marginTop: ms(-5),
    },
    np_text: {
        fontSize: ms(20),
        textAlign: 'center',
        fontFamily: haddingFonts.Font_600,
        color: colors.np_text,
    },
    np_sub_text: {
        fontSize: ms(14),
        textAlign: 'center',
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        marginTop: ms(10),
        lineHeight: ms(17),
    },
});
