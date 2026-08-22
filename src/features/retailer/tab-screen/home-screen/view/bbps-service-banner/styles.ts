/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const BbpsServiceBannerStyles = StyleSheet.create({
    np_container: {
        height: ms(96),
        marginHorizontal: ms(16),
        marginTop: ms(8),
        marginBottom: ms(10),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
        overflow: 'hidden',
    },
    np_gradient: {
        flex: 1,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    np_content: {
        width: '48%',
        height: '100%',
        paddingLeft: ms(15),
        zIndex: 1,
        gap: ms(8),
        justifyContent: 'center',
    },
    np_title: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        lineHeight: ms(14),
    },
    np_brand: {
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
        lineHeight: ms(17),
    },
    np_caption: {
        marginTop: ms(2),
        color: colors.np_primary,
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_image: {
        position: 'absolute',
        top: ms(-4),
        right: ms(-2),
        width: '58%',
        height: ms(100),
        opacity: 1,
    },
});
