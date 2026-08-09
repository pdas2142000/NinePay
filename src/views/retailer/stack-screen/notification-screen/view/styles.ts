import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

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
    np_children_box: {
        flexDirection: 'row',
        backgroundColor: colors.np_text + '0D',
        borderColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderRadius: ms(100),
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
        gap: ms(5),
        alignItems: 'center',
    },
    np_clear: {
        backgroundColor: colors.np_error + '1A',
        borderColor: colors.np_error + '0D',
    },
    np_children_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
        textAlign: 'center',
        textTransform: 'capitalize',
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
});
