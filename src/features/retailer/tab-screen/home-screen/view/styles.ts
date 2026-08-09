import { StyleSheet } from 'react-native';
import { colors, ms, spacing } from '../../../../../theme';

export const HomeScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_white,
    },
    np_scroll_content: {
        // paddingTop: ms(25),
        paddingBottom: ms(30),
    },
    np_inner_container: {
        paddingHorizontal: spacing.md,
    },
    np_header_container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
    },
    errorContainer: {
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        color: 'red',
        fontSize: 14,
    },
});
