/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const AppFooterStyles = StyleSheet.create({
    np_footer_container: {
        alignItems: 'center',
        gap: ms(8),
        marginTop: ms(32),
        marginBottom: ms(24),
        paddingHorizontal: ms(16),
    },
    np_divider_box: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
    },
    np_divider: {
        width: ms(52),
        height: ms(1),
        backgroundColor: colors.np_primary + '1A',
    },
    np_heart_box: {
        width: ms(28),
        height: ms(28),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_error + '0D',
    },
    np_inner_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(4),
    },
    np_support_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    np_brand_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
    },
    np_refer_box: {
        paddingHorizontal: ms(12),
        paddingVertical: ms(5),
        borderRadius: ms(100),
        backgroundColor: colors.np_orange + '0D',
    },
    np_refer_text: {
        color: colors.np_orange,
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        textAlign: 'center',
    },
});
