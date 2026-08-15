/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms, spacing } from '@theme';

export const WorkInProgressStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_background,
        padding: spacing.md,
    },
    np_animation_box: {
        width: ms(160),
        height: ms(160),
        overflow: 'hidden',
    },
    np_animation: {
        width: '100%',
        height: '100%',
    },
    np_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '99',
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_button_container: {
        width: '100%',
    },
});
