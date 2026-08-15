/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const SelectionListStyles = StyleSheet.create({
    np_selection_list: {
        backgroundColor: colors.np_primary + '0D',
        borderColor: colors.np_primary + '1A',
        borderWidth: ms(1),
        paddingHorizontal: ms(8),
        paddingVertical: ms(7),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
    },
    np_image_box: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(100),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        borderColor: colors.np_primary + '1A',
        borderWidth: ms(1),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_selection_left_box: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
        gap: ms(8),
    },
    np_title: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        lineHeight: ms(15),
    },
    np_sub_title: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        lineHeight: ms(15),
    },
    np_text_box: {
        gap: ms(2),
    },
    np_active_container: {
        backgroundColor: colors.np_orange + '0D',
        borderColor: colors.np_orange + '1A',
    },
    np_active_image_box: {
        borderColor: colors.np_orange + '1A',
    },
    np_active_text: {
        color: colors.np_orange,
    },
});
