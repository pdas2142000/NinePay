/** React Imports */
import { StyleSheet } from 'react-native';

/** Theme */
import { colors, fonts, ms, spacing } from '@theme';

export const NetworkErrorScreenStyles = StyleSheet.create({
    np_ofline_container: {
        flex: 1,
        backgroundColor: colors.np_background,
        padding: spacing.md,
    },
    np_net_box: {
        width: ms(230),
        height: ms(230),
    },
    np_header_container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_header: {
        fontFamily: fonts.Font_700,
        fontSize: ms(18),
        textTransform: 'capitalize',
        color: colors.np_primary,
    },
    np_sub_header: {
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
        color: colors.np_gray,
        textAlign: 'center',
        // lineHeight: ms(20),
        marginTop: ms(2),
    },
    np_reload: {
        height: ms(51),
        backgroundColor: colors.np_primary,
        borderRadius: ms(8),
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: ms(16),
        width: '100%',
    },
    np_retry: {
        fontFamily: fonts.Font_500,
        fontSize: ms(15),
        color: colors.np_white,
    },
});
