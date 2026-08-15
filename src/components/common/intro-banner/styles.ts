/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const IntroBannerStyles = StyleSheet.create({
    container: {
        position: 'relative',
        minHeight: ms(106),
        paddingHorizontal: ms(16),
        paddingVertical: ms(14),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(13),
        borderRadius: ms(18),
        overflow: 'hidden',
        backgroundColor: colors.np_primary,
        boxShadow: '0px 5px 16px rgba(7, 13, 91, 0.12)',
    },
    decorTop: {
        position: 'absolute',
        top: ms(-58),
        right: ms(-34),
        width: ms(130),
        height: ms(130),
        borderRadius: ms(65),
        backgroundColor: colors.np_white + '0D',
    },
    decorBottom: {
        position: 'absolute',
        left: ms(-42),
        bottom: ms(-62),
        width: ms(100),
        height: ms(100),
        borderRadius: ms(50),
        backgroundColor: colors.np_white + '0A',
    },
    icon: {
        width: ms(46),
        height: ms(46),
        flexShrink: 0,
        borderRadius: ms(15),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white + '1F',
        borderWidth: 1,
        borderColor: colors.np_white + '2E',
        zIndex: 1,
    },
    copy: { flex: 1, zIndex: 1 },
    title: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    description: {
        marginTop: ms(4),
        color: colors.np_white + 'B3',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(15),
    },
});
