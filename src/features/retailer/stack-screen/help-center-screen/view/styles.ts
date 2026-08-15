/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const HelpCenterStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_header_box: {
        marginBottom: ms(2),
    },
    np_step_badge: {
        paddingHorizontal: ms(8),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_step_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(8),
        letterSpacing: ms(0.4),
    },
    np_optional_badge: {
        paddingHorizontal: ms(8),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_orange + '0A',
    },
    np_optional_text: {
        color: colors.np_orange,
        fontFamily: fonts.Font_600,
        fontSize: ms(8),
        letterSpacing: ms(0.3),
    },
    np_wrapper: {
        position: 'relative',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        overflow: 'hidden',
        padding: ms(14),
        gap: ms(18),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 14px rgba(7, 13, 91, 0.06)',
    },
    np_form_container: {
        gap: ms(12),
    },
    np_form_content_box: {
        gap: ms(22),
    },
    np_btn_box: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: ms(2),
    },
    np_btn_inner: {
        width: 'auto',
    },
    np_atachment_box: {
        gap: ms(14),
        marginBottom: ms(2),
    },

    //upload fields styles
    np_attachment_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(14),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(11),
        backgroundColor: colors.np_primary + '04',
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0D',
    },
    np_header_left_Container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flexShrink: 1,
    },
    iconContainer: {
        width: ms(38),
        height: ms(38),
        borderRadius: ms(11),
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
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },
    subtitle: {
        marginTop: ms(2),
        fontSize: ms(10),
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
        padding: ms(12),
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
        backgroundColor: colors.np_white + 'E6',
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
        paddingHorizontal: ms(16),
    },
    np_lock_box: {
        width: ms(44),
        height: ms(44),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '17',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.08)',
    },
    np_desable_text_box: {
        backgroundColor: colors.np_white,
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '88%',
        paddingHorizontal: ms(12),
        paddingVertical: ms(7),
        borderRadius: ms(12),
    },
    np_desable_text: {
        color: colors.np_primary,
        textAlign: 'center',
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        lineHeight: ms(16),
    },
});
