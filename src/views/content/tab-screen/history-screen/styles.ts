import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../theme';

export const HistoryScreenStyles = StyleSheet.create({
    np_text: {},
    np_button: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(8),
        backgroundColor: colors.np_text + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
