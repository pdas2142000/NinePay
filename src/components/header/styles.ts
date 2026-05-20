import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../theme';

export const HeaderStyles = StyleSheet.create({
    np_screen_header_box: {
        marginTop: ms(15),
    },
    np_icon_box: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },
    np_screen_header_text_box: {
        marginTop: ms(7),
    },
    np_screen_header_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(18),
    },
    np_screen_header_sub_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
});
