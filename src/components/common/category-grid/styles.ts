import { StyleSheet } from 'react-native';

import { colors, fonts, ms } from '@theme';

export const CategoryGridStyles = StyleSheet.create({
    np_grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: ms(14),
        paddingHorizontal: ms(8),
    },
    np_item: {
        width: '25%',
        alignItems: 'center',
        paddingVertical: ms(2),
    },
    np_icon_container: {
        width: ms(52),
        height: ms(52),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(18),
    },
    np_title: {
        minHeight: ms(30),
        marginTop: ms(8),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(10.5),
        lineHeight: ms(13),
        textAlign: 'center',
    },
});
