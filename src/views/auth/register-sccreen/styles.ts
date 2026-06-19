import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

export const RegisterScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        flex: 1,
        paddingHorizontal: ms(18),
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
        paddingHorizontal: ms(4),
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
        backgroundColor: colors.np_primary,
    },
    np_inactive_circle: {
        backgroundColor: colors.np_light_gray,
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
        color: colors.np_light_gray,
    },
    np_line: {
        flex: 1,
        height: 2,
        backgroundColor: colors.np_light_gray,
        marginHorizontal: -ms(10),
        zIndex: 1,
    },
    np_active_line: {
        backgroundColor: colors.np_primary,
    },
    np_header_info: {},
    np_header_title: {
        fontFamily: haddingFonts.Font_700,
        fontSize: ms(20),
        color: colors.np_primary,
    },
    np_header_description: {
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        color: colors.np_text + '80',
        lineHeight: ms(18),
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
    },
    np_footer_wrapper: {
        marginBottom: ms(20),
        marginTop: ms(-10),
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
    np_back_text: {
        color: colors.np_orange,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_btn_container: {
        marginTop: ms(10),
    },

    // document review
    np_review_header_info: {
        marginBottom: ms(10),
    },
    np_review_header_title: {
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
    },
    np_document_review: {
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        padding: ms(11),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
        gap: ms(15),
    },
    np_document_review_content: {
        flexDirection: 'row',
        gap: ms(15),
    },
    np_document_view: {
        flex: 1,
        gap: ms(5),
    },
    np_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_icon_box: {
        backgroundColor: colors.np_primary + '0D',
        width: ms(22),
        height: ms(22),
        borderRadius: ms(100),
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_info_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
        textTransform: 'capitalize',
    },
    np_user_info_box: {
        flex: 1,
    },
    np_info_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        color: colors.np_text + '8A',
    },
    np_document_review_body_info: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: ms(10),
    },
    np_document_image_container: {
        borderWidth: ms(0.8),
        borderRadius: ms(10),
        borderColor: colors.np_text + '26',
        paddingHorizontal: ms(10),
        paddingVertical: ms(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    np_document_info_box: {
        flexDirection: 'row',
        gap: ms(10),
        flex: 1,
    },
    np_logo_box: {
        width: ms(35),
        height: ms(35),
        overflow: 'hidden',
        padding: ms(2),
    },
    np_preview_box: {
        backgroundColor: colors.np_primary + '0D',
        width: ms(25),
        height: ms(25),
        borderRadius: ms(5),
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_modal_content: {
        padding: ms(10),
    },
    np_info_footer_box: {
        backgroundColor: colors.np_secondary + '0D',
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        borderRadius: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        marginTop: ms(15),
    },
    np_info_circle: {
        width: ms(7),
        height: ms(7),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_info_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_info_footer_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(11),
        color: colors.np_primary,
        lineHeight: ms(15),
    },
    np_info_footer_sub_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        color: colors.np_primary,
    },
});
