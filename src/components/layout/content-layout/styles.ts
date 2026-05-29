import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../theme';

export const ContentLayoutStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_white,
    },
    np_header_container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
    },
    np_scroll_content: {
        paddingBottom: ms(30),
        flexGrow: 1,
    },
    np_content: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
});
