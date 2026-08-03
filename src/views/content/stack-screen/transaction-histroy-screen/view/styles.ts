import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const TransactionHistoryScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(10),
    },
    np_list_right_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(1),
    },
    np_amount: {
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
        textTransform: 'capitalize',
        marginTop: ms(-2),
    },
});
