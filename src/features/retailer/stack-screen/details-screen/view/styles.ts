import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const DetailsScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_modal_content: {
        padding: ms(10),
    },
    np_section_heading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(12),
    },
    np_heading_accent: {
        width: ms(4),
        height: ms(28),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary,
    },
    np_section_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_section_caption: {
        marginTop: ms(1),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_documents_section: {
        marginTop: ms(24),
        marginBottom: ms(10),
    },

    //Personal details styles
    np_document_review: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        gap: ms(12),
        shadowColor: colors.np_primary_dark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
        elevation: 2,
    },
    np_document_view: {
        flex: 1,
        gap: ms(8),
    },
    np_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        minHeight: ms(38),
    },

    np_info_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12.5),
        color: colors.np_text,
    },
    np_icon_box: {
        backgroundColor: colors.np_primary + '0A',
        width: ms(32),
        height: ms(32),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_user_info_box: {
        flex: 1,
        minWidth: 0,
        minHeight: ms(44),
        paddingHorizontal: ms(2),
        paddingVertical: ms(4),
    },
    np_info_label_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        marginBottom: ms(5),
    },
    np_info_label_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(2),
        backgroundColor: colors.np_primary + 'A6',
    },
    np_info_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_text + '73',
    },
    np_document_review_body_info: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    np_document_image_container: {
        minHeight: ms(60),
        borderWidth: 1,
        borderRadius: ms(12),
        borderColor: colors.np_primary + '0D',
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '05',
    },
    np_document_info_box: {
        flexDirection: 'row',
        gap: ms(10),
        flex: 1,
    },
    np_logo_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(11),
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_preview_box: {
        backgroundColor: colors.np_primary + '0A',
        width: ms(32),
        height: ms(32),
        borderRadius: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
});
