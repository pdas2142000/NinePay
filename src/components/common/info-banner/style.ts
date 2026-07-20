import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const InfoBannerStyles = StyleSheet.create({
    np_info_footer_box: {
        backgroundColor: colors.np_primary + '0D',
        borderColor: colors.np_primary + '1A',
        borderWidth: ms(1),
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
    
});
