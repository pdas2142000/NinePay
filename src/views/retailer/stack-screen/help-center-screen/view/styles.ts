import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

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
    np_wrapper: {
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
        borderRadius: ms(16),
        overflow: 'hidden',
        padding: ms(10),
        gap: ms(15),
    },
    np_form_container: {},
    np_form_content_box: {
        gap: ms(20),
    },
    np_btn_box: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: ms(-30),
    },
    np_btn_inner: {
        width: 'auto',
    },
    np_atachment_box: {
        gap: ms(16),
        marginBottom: ms(-15),
    },

    //upload fileds styles
    np_attachment_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(10),
        backgroundColor: colors.np_white,
        elevation: 2,
        shadowColor: colors.np_text + '80',
    },
    np_header_left_Container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flexShrink: 1,
    },
    iconContainer: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_view_container: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTextContainer: {
        flexShrink: 1,
    },
    title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    subtitle: {
        fontSize: ms(12),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
    },
    uploadBox: {
        height: ms(90),
        borderWidth: ms(1),
        borderStyle: 'dashed',
        borderColor: colors.np_primary + '1A',
        borderRadius: ms(12),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    form: {
        padding: ms(10),
        flex: 1,
    },
    uploadText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
    },
    fileInfo: {
        marginTop: ms(6),
        fontSize: ms(12),
        fontFamily: fonts.Font_400,
        color: colors.np_text + '80',
    },
    np_button_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flex: 1,
    },

    uploadButton: {
        marginTop: ms(14),
        paddingHorizontal: ms(20),
        height: ms(40),
        borderRadius: ms(100),
        backgroundColor: colors.np_orange + '0D',
        borderColor: colors.np_orange + '0D',
        borderWidth: ms(1),
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    disabledButton: {
        opacity: 0.6,
    },
    np_clear: {
        backgroundColor: colors.np_text + '0D',
        borderColor: colors.np_text + '0D',
    },
    np_success: {
        backgroundColor: colors.np_green + '0D',
        borderColor: colors.np_green + '0D',
    },
    uploadButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_orange,
    },
    np_modal_content: {
        padding: ms(16),
    },

    //UploadProgress styles
    progressRow: {
        marginTop: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressTrack: {
        flex: 1,
        height: ms(8),
        backgroundColor: colors.np_text + '1A',
        borderRadius: ms(20),
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.np_primary,
    },
    progressText: {
        marginLeft: 10,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },

    // desable box
    np_desable_box: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.np_black + '40',
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(20),
        paddingHorizontal: ms(16),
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
