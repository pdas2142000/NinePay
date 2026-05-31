import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const AppFooterStyles = StyleSheet.create({
    np_footer_container: {
        alignItems: 'center',
        gap: ms(2),
        marginTop: ms(40),
        marginBottom: ms(30),
    },
    np_inner_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
    },
    np_refer_text: {
        color: colors.np_orange,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    np_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(25),
        textAlign: 'center',
    },
});
