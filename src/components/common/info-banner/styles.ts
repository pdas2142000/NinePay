/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const InfoBannerStyles = StyleSheet.create({
    np_info_footer_box: {
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        paddingHorizontal: ms(12),
        paddingVertical: ms(7),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        marginTop: ms(5),
    },
    np_info_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_info_footer_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(11),
        color: colors.np_primary,
        lineHeight: ms(15),
    },

    // Design parttern one
    np_info_box: {
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        paddingVertical: ms(7),
        paddingHorizontal: ms(10),
    },
    np_image_box: {
        width: ms(50),
        height: ms(50),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_status_text: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
        lineHeight: ms(18),
    },
    np_status_sub_text: {
        color: colors.np_text + '80',
        fontSize: ms(12),
        fontFamily: fonts.Font_500,
        flexShrink: 1,
    },
    np_banner_text_box: { flexShrink: 1, gap: ms(2) },

    //banner two
    np_info_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        flexShrink: 1,
    },
    np_info_image_box: {
        width: ms(50),
        height: ms(50),
        overflow: 'hidden',
    },
});
