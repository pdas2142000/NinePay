import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const customTabStyles = StyleSheet.create({
    as_tab_bar: {
        overflow: 'visible',
        backgroundColor: colors.np_white,
        boxShadow: '0px -2px 7px rgba(4, 10, 86, 0.06)',
    },
    as_safe_area: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: ms(3),
        backgroundColor: colors.np_white,
    },
    as_main_wrapper: {
        height: ms(54),
        paddingHorizontal: ms(2),
        paddingVertical: ms(6),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(11),
        backgroundColor: colors.np_white,
    },
    as_tab_button: {
        height: ms(38),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingHorizontal: ms(4),
        borderRadius: ms(19),
        borderWidth: 1,
        overflow: 'hidden',
    },
    as_icon_box: {
        flexShrink: 0,
        width: ms(25),
        height: ms(25),
        borderRadius: ms(14),
        alignItems: 'center',
        justifyContent: 'center',
    },
    as_label_box: {
        overflow: 'hidden',
        justifyContent: 'center',
    },
    as_button_text: {
        marginLeft: ms(5),
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_700,
        fontSize: ms(9.5),
        lineHeight: ms(12),
        includeFontPadding: false,
    },
});
