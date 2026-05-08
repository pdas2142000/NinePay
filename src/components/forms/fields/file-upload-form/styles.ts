import { StyleSheet } from 'react-native';
import { colors, fonts, isTab, ms } from '../../../../theme';

export const FileUploadFormstyles = StyleSheet.create({
    np_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        padding: ms(12),
        elevation: ms(3),
        shadowColor: colors.np_black,
    },
    np_lable_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_lable_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: isTab ? ms(15) : ms(13),
    },
    np_lable_icon_box: {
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
        gap: ms(5),
    },
    np_image_upload_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flexShrink: 1,
    },
    np_image_box: {
        width: ms(55),
        height: ms(55),
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(10),
        overflow: 'hidden',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_image_info_box: {
        gap: ms(2),
        flexShrink: 1,
    },
    np_image_info_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        textDecorationLine: 'underline',
        textDecorationColor: colors.np_primary,
    },
    np_image_info_subtext: {
        color: colors.np_text + '33',
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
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
});
