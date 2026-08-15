/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ListItemDataStyles = StyleSheet.create({
    np_list_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        gap: ms(10),
        flexShrink: 1,
    },
    np_list_left_box: {
        flexShrink: 1,
    },
    np_list_left_inner_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(4),
    },
    np_list_left_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
        textTransform: 'capitalize',
    },
    np_date: {
        fontSize: ms(13),
    },
    np_list_description: {
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        textTransform: 'capitalize',
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(100),
        backgroundColor: colors.np_text + '80',
    },
});
