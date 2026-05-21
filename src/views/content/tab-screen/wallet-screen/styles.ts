import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../../../theme';

export const WalletScreenStyles = StyleSheet.create({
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
});
