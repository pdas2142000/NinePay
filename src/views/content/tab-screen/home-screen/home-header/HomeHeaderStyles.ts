import { StyleSheet } from 'react-native';
import { colors, haddingFonts, ms, spacing } from '../../../../../theme';

export const HomeHeaderStyles = StyleSheet.create({
    np_header_container: {
        paddingHorizontal: spacing.md,
        paddingVertical: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.np_white,

        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 6,
    },
    np_header_shadow: {
        elevation: ms(3),
        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    np_header_left_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_header_right_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_image_box: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(100),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        elevation: ms(2),
        shadowColor: colors.np_black + '80',
    },
    np_header_name: {
        fontSize: ms(14),
        color: colors.np_text,
        fontFamily: haddingFonts.Font_500,
    },
    np_btn_box: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(100),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
});
