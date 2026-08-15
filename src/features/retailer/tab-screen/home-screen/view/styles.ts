/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const HomeScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_white,
    },
    np_scroll_content: {
        paddingBottom: ms(30),
    },
    np_inner_container: {
        paddingTop: ms(20),
        backgroundColor: colors.np_white,
        marginTop: 0,
        zIndex: 2,
    },
    np_banner_parallax: {
        zIndex: 1,
        overflow: 'hidden',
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
