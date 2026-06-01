import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const HelpCenterStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(10),
    },
    np_header_box: {
        gap: ms(4),
    },
    np_text_header: {
        fontSize: ms(17),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    np_text_sub_header: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
    },
    np_form_container: {
        flexGrow: 1,
        marginTop: ms(15),
    },
});
