import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../theme';

export const NotificationScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
    },
    np_modal_content: {
        padding: ms(16),
        gap: ms(5),
    },
    np_date: {
        fontSize: ms(14),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
    },
    np_modal_desc: {
        fontSize: ms(13),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        lineHeight: ms(18),
    },
});
