import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

export const RegisterScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        flex: 1,
        paddingHorizontal: ms(13),
    },
    np_form_wrapper: {
        marginTop: ms(10),
    },
    np_header_wrapper: {
        width: '100%',
        height: ms(80),
    },
    np_stepper_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '75%',
        alignSelf: 'center',
        paddingTop: ms(15),
    },
    np_step_container: {
        alignItems: 'center',
        zIndex: ms(2),
    },
    np_circle: {
        width: ms(32),
        height: ms(32),
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_active_circle: {
        backgroundColor: colors.np_primary, // Dark purple/blue from image
    },
    np_inactive_circle: {
        backgroundColor: '#D1D1D6', // Grey circle
    },
    np_label: {
        position: 'absolute',
        top: ms(40),
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        width: ms(120),
        textAlign: 'center',
    },
    np_active_label: {
        color: colors.np_primary,
    },
    np_inactive_label: {
        color: '#D1D1D6',
    },
    np_line: {
        flex: 1,
        height: 2,
        backgroundColor: '#D1D1D6',
        marginHorizontal: -ms(10),
        zIndex: 1,
    },
    np_active_line: {
        backgroundColor: '#4A4E8E',
    },
    np_header_info: {},
    np_header_title: {
        fontFamily: haddingFonts.Font_700,
        fontSize: ms(20),
        color: colors.np_primary,
    },
    np_header_description: {
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        color: colors.np_gray + '8A',
        lineHeight: ms(16),
    },
    np_form_content: {
        marginTop: ms(32),
    },
    np_upload_document_wraper: {
        gap: ms(15),
    },
    np_register_footer: {
        marginTop: ms(20),
    },
    np_footer_container: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(5),
        // backgroundColor: 'red',
    },
    np_footer_wrapper: {
        marginBottom: ms(20),
    },
    np_text: {
        color: colors.np_gray, // gray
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
    np_back_button: {
        backgroundColor: '#ffe7d8',
        borderWidth: ms(0.8),
        borderColor: '#ffdcc4',
        height: ms(45),
        borderRadius: ms(100),
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: ms(15),
    },
    np_back_text: {
        color: colors.np_orange,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_btn_container: {
        marginTop: ms(10),
    },
});
