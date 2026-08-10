import { StyleSheet } from 'react-native';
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
        paddingTop: ms(15),
        backgroundColor: colors.np_white,
        borderTopRightRadius: ms(15),
        borderTopLeftRadius: ms(15),
        marginTop: ms(-10),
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
