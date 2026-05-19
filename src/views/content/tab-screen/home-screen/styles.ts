import { StyleSheet } from 'react-native';
import { colors, ms, spacing } from '../../../../theme';

export const HomeScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_white,
    },
    np_scroll_content: {
        // paddingTop: ms(25),
        paddingHorizontal: spacing.md,
        paddingBottom: ms(30),
    },
});
