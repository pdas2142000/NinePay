/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { ms } from '@theme';

export const TopupListScreenStyles = StyleSheet.create({
    np_search_bar: {
        height: ms(43),
        borderRadius: ms(13),
    },
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(10),
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
    np_filter_container: {
        padding: ms(16),
    },
});
