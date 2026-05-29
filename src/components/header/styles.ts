import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../theme';

export const HeaderStyles = StyleSheet.create({
    np_screen_header_box: {
        paddingHorizontal: ms(13),
        backgroundColor: colors.np_white,
        shadowColor: colors.np_black + '80',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 4,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: ms(12),
        gap: ms(10),
        zIndex: 9999,
    },
    np_icon_box: {
        width: ms(32),
        height: ms(32),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },
    np_screen_header_text_box: {
        // backgroundColor: 'red',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    np_screen_header_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(17),
    },
    np_screen_header_sub_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
});
