import { StyleSheet } from 'react-native';
import { colors, ms, spacing } from '../../../../theme';

export const SetupYourWalletStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_scroll_view: {
        flexGrow: 1,
    },
    np_content: {
        flex: 1,
        paddingHorizontal: spacing.md,
    },
    np_form_container: {
        marginVertical: ms(20),
    },
});
