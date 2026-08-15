/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, isTab, ms } from '@theme';

export const FileUploadFormstyles = StyleSheet.create({
    np_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        padding: ms(12),
        elevation: ms(3),
        shadowColor: colors.np_black,
        position: 'relative',
        overflow: 'hidden',
    },
    np_label_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_optional_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_text,
    },
    np_label_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: isTab ? ms(15) : ms(13),
    },
    np_label_icon_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_action_btn_wrapper: {
        marginRight: ms(2),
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
    np_input_box: {
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '1A',
        padding: ms(5),
        borderRadius: ms(15),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: ms(12),
        gap: ms(10),
    },
    np_image_upload_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flexShrink: 1,
    },
    np_image_box: {
        width: ms(60),
        height: ms(60),
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(10),
        overflow: 'hidden',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_uploaded_image: {
        width: '100%',
        height: '100%',
    },
    np_image_info_box: {
        gap: ms(5),
        flexShrink: 1,
    },
    np_image_info_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        textDecorationColor: colors.np_primary,
        textDecorationLine: 'underline',
    },
    np_active_text: {
        textDecorationLine: 'none',
        color: colors.np_black,
    },
    np_image_info_subtext: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
    },
    np_image_info: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(10),
        backgroundColor: colors.np_text + '33',
    },
    np_action_container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: -10,
    },
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
    np_modal_content: {
        padding: ms(10),
    },
    np_button_box: {
        gap: ms(3),
        marginBottom: ms(20),
    },
    np_button: {
        paddingVertical: ms(3),
    },
    np_button_text: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_desable_box: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.np_text + '26',
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
    },
    np_lock_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
    },
    np_desable_text_box: {
        backgroundColor: colors.np_white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(10),
        paddingVertical: ms(5),
        borderRadius: ms(10),
    },
    np_desable_text: {
        color: colors.np_primary,
        textAlign: 'center',
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
});
