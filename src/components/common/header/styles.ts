/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const HeaderStyles = StyleSheet.create({
    np_screen_header_box: {
        backgroundColor: colors.np_white,
        shadowColor: colors.np_black + '80',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 4,
        zIndex: 9999,
    },
    np_screen_header_inner_box: {
        height: ms(52),
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_white,
        paddingHorizontal: ms(13),
        gap: ms(10),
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
        alignItems: 'center',
    },
    np_screen_header_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(17),
        textTransform: 'capitalize',
    },
    np_screen_header_sub_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_bottom_content: {
        paddingHorizontal: ms(12),
        paddingBottom: ms(10),
    },
    np_screen_header_child: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
});
