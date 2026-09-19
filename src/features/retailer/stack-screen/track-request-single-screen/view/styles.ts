/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { ms } from '@theme';

export const TrackRequestSingleScreenStyles = StyleSheet.create({
    np_search_bar: {
        height: ms(43),
        borderRadius: ms(13),
    },
    np_filter_container: {
        padding: ms(16),
    },
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_recharge_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_empty_container: {
        marginTop: ms(-30),
    },
    np_recharge_header_box: {
        marginBottom: ms(12),
    },
    np_bank_list: {
        gap: ms(16),
    },
});
