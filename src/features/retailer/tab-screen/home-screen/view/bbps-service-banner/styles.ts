import { StyleSheet } from 'react-native';

import { colors, fonts, ms } from '@theme';

export const BbpsServiceBannerStyles = StyleSheet.create({
    np_container: {
        height: ms(100),
        marginHorizontal: ms(16),
        marginVertical: ms(8),
        backgroundColor: colors.np_primary + '0D',
        borderWidth: 1,
        borderColor: colors.np_primary + '1A',
        borderRadius: ms(11),
        overflow: 'hidden',
    },
    np_gradient: {
        flex: 1,
        justifyContent: 'center',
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
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        lineHeight: ms(14),
    },
    np_brand: {
        color: colors.np_primary,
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
        height: ms(104),
        opacity: 0.9,
    },
});
