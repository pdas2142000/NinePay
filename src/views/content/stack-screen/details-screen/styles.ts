import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../../theme';

export const DetailsScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(10),
    },
    np_modal_content: {
        padding: ms(10),
    },

    //Personal details styles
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
    np_document_view: {
        flex: 1,
        gap: ms(5),
    },
    np_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },

    np_info_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
        textTransform: 'capitalize',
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
        alignItems: 'center',
        justifyContent: 'center',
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
    np_empty_container: {
        marginTop: ms(-30),
    },
});
