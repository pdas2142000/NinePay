/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, isTab, ms } from '@theme';

export const DocumentUploadFormstyles = StyleSheet.create({
    uploadBox: {
        padding: ms(12),
        borderWidth: ms(1),
        borderStyle: 'dashed',
        borderColor: colors.np_primary + '1A',
        borderRadius: ms(12),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    np_error_container: {
        borderColor: colors.np_error + '66',
        backgroundColor: colors.np_error + '12',
    },
    iconContainer: {
        marginBottom: ms(5),
    },
    uploadText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
    },
    fileInfo: {
        fontSize: ms(12),
        fontFamily: fonts.Font_400,
        color: colors.np_text + '80',
        textAlign: 'center',
    },
    np_modal_content: {
        padding: ms(16),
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
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
    np_imageContainer: {
        width: ms(60),
        height: ms(60),
        borderRadius: ms(12),
        overflow: 'hidden',
    },
    np_info_cintainer: {
        flexShrink: 1,
    },
    np_content_view_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        alignSelf: 'flex-start',
        flexShrink: 1,
    },
    np_file_name: {
        color: colors.np_text,
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
    },
    np_file_size: {
        color: colors.np_text + '80',
        fontSize: ms(12),
        fontFamily: fonts.Font_500,
    },
    np_other_docs: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.np_white,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
});
