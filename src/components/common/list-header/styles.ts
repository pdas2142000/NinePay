import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const ListHeaderStyles = StyleSheet.create({
    np_transactions_header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // marginTop: ms(25),
        // marginBottom: ms(15),
    },
    np_box_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    np_box_button: {
        gap: ms(3),
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingVertical: ms(4),
        paddingHorizontal: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
    np_box_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_primary,
    },
});
