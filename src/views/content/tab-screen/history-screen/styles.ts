import { StyleSheet } from 'react-native';
import { ms } from '../../../../theme';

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
});
