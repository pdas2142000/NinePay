/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ReceiptActionsStyles = StyleSheet.create({
    np_action_button_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_action_button: {
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        padding: ms(5),
    },
    np_action_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1.5),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_action_button_text: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
        lineHeight: ms(18),
    },
});
