/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const DropdownContentStyles = StyleSheet.create({
    np_dropdown_content: {
        flex: 1,
    },
    np_dropdown_item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(10),
        gap: ms(10),
    },
    np_text: {
        flex: 1,
        flexShrink: 1,
        color: colors.np_black,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_action: {
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_status_text: {
        flexShrink: 0,
        color: colors.np_orange,
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
    },
});
