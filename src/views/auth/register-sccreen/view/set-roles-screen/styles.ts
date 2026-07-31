/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, haddingFonts, ms } from '../../../../../theme';

/** Main Export */
export const SetRolesStyles = StyleSheet.create({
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
        fontSize: ms(23),
    },
    np_role_header_text: {
        color: colors.np_primary,
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(20),
    },
    np_sub_header_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_400,
        fontSize: ms(14),
        lineHeight: ms(18),
    },
    np_form_wrapper: {
        flexGrow: 1,
        paddingTop: ms(20),
    },
    np_image_box: {
        width: '93%',
        height: ms(240),
        marginTop: ms(40),
        alignSelf: 'center',
    },
    np_text_box: {
        alignSelf: 'center',
    },
    np_text: {
        textAlign: 'center',
    },
});
