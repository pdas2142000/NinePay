import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const ContactUsScreenStyles = StyleSheet.create({
    np_container: {
        marginTop: ms(15),
        paddingHorizontal: ms(16),
    },
    np_content_wrapper: {},
    np_info_box: {
        gap: ms(8),
    },
    np_title: {
        fontSize: ms(20),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
    },
    np_description: {
        fontSize: ms(15),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_list_box: {
        gap: ms(10),
        marginTop: ms(40),
    },
    /**list data styles */
    np_list_item_box: {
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
});
