import { StyleSheet } from 'react-native';
import { colors, haddingFonts, ms, spacing } from '../../../../../../theme';

export const HomeHeaderStyles = StyleSheet.create({
    np_header_container: {
        paddingHorizontal: spacing.md,
        paddingVertical: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.np_white,

        // base shadow (only default state)
        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 6,
        elevation: 5,
    },

    np_header_left_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },

    np_header_right_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },

    np_image_box: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(8),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        elevation: ms(2),
        shadowColor: colors.np_black + '80',
    },

    np_header_name: {
        fontSize: ms(14),
        color: colors.np_white,
        fontFamily: haddingFonts.Font_500,
        textTransform: 'uppercase',
    },

    np_btn_box: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(8),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
    np_bg_update: {
        backgroundColor: colors.np_white,
    },
    np_bg_update_text: {
        color: colors.np_text,
    },
    bp_bg_update_icon_box: {
        backgroundColor: colors.np_primary + '0D',
        borderColor: colors.np_primary + '1A',
    },
});
