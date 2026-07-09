import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const RegisterScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_container_wrapper: {
        flex: 1,
    },
    np_content_header: {
        marginTop: ms(5),
    },
    np_header_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(17),
    },
    np_sub_header_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        marginTop: ms(5),
    },
    np_form_wrapper: {
        flexGrow: 1,
        paddingTop: ms(20),
    },
});
