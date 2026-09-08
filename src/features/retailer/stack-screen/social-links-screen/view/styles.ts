import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const SocialLinksScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_list_box: { gap: ms(12) },
    np_link_value: {
        marginTop: ms(3),
        color: colors.np_primary_dark,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_link_hint: {
        marginTop: ms(2),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
});
