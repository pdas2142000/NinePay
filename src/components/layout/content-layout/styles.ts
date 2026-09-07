import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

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
        elevation: 8,
    },
    np_scroll_content: {
        paddingBottom: ms(30),
        flexGrow: 1,
    },
    np_content: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_loader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
        marginVertical: ms(20),
    },
    np_loader_text: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_header_bottom_row: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_header_bottom_content: {
        flex: 1,
    },
});
