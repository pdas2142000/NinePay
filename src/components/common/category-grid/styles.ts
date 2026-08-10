import { StyleSheet } from 'react-native';

import { colors, fonts, ms } from '@theme';

export const CategoryGridStyles = StyleSheet.create({
    np_grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: ms(10),
    },
    np_item: {
        width: '20%',
        alignItems: 'center',
    },
    np_icon_container: {
        width: ms(45),
        height: ms(45),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: ms(0.7),
        borderColor: colors.np_primary + '12',
        borderRadius: ms(12),
        shadowColor: colors.np_primary,
        shadowOffset: { width: 0, height: ms(2) },
        shadowOpacity: 0.08,
        shadowRadius: ms(6),
        elevation: 2,
    },
    np_title: {
        minHeight: ms(30),
        marginTop: ms(7),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        lineHeight: ms(13),
        textAlign: 'center',
    },
});
