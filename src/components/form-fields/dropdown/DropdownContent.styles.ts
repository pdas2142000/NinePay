/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const DropdownContentStyles = StyleSheet.create({
    np_dropdown_content: {
        flex: 1,
    },
    np_dropdown_item: {
        // backgroundColor: colors.np_error,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(10),
    },
    np_text: {
        color: colors.np_black,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
});
