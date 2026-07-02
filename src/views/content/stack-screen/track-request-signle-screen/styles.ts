import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const TrackRequestSingleScreenStyles = StyleSheet.create({
    np_container: {
        marginTop: ms(10),
        paddingHorizontal: ms(16),
    },
    np_content_wrapper: {
        gap: ms(20),
    },
    np_info_container: {
        gap: ms(10),
    },
    np_header_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    np_header_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    np_info_item: {
        gap: ms(5),
        flexDirection: 'row',
    },
    np_info_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
        textTransform: 'capitalize',
        textAlign: 'center',
        paddingVertical: ms(2),
    },
    np_info_value: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_text,
        textTransform: 'capitalize',
        textAlign: 'center',
    },

    np_list_box: {
        flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_file_name_box: {
        flexShrink: 1,
    },
    np_file_name_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        color: colors.np_text,
    },
    np_file_size_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        color: colors.np_text + '80',
    },
    np_view_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_info_wrapper: {
        overflow: 'hidden',
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
        flex: 1,
    },
    np_info_inner: {
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '08',
        alignItems: 'center',
        borderBottomWidth: ms(1),
        borderColor: colors.np_primary + '08',
    },
    np_info_box: {
        backgroundColor: colors.np_white,
        alignItems: 'center',
        padding: ms(5),
    },
    np_wrapper_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
        flex: 1,
    },

    np_no_attachment: {
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(10),
        gap: ms(5),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_no_attachment_anim: {
        width: ms(40),
        height: ms(40),
        overflow: 'hidden',
    },
    np_no_attachment_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text + '99',
        textAlign: 'center',
        paddingBottom: ms(5),
    },
    np_status_container: {
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        padding: ms(10),
        gap: ms(5),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_status_date: {
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        color: colors.np_text,
        textTransform: 'capitalize',
        textAlign: 'center',
    },

    /**
     * Draft Styles
     */
    np_draft_wrapper: {
        marginVertical: ms(20),
    },
});
