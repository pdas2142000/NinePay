import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../theme';

export const HistoryScreenStyles = StyleSheet.create({
    np_text: {},
    np_content_container: {
        paddingBottom: ms(50),
    },
    np_transactions_list_container: {
        flex: 1,
        marginTop: ms(20),
        paddingHorizontal: ms(16),
    },
    np_not_found_container: {
        marginTop: ms(-20),
    },
    np_filter_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
});
