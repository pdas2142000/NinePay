/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const BbpsBillerScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        padding: ms(16),
        backgroundColor: colors.np_background,
    },
    np_list: {
        gap: ms(12),
    },
    np_search_bar: {
        marginBottom: ms(16),
    },
    np_bharat_connect_logo: {
        width: ms(96),
        height: ms(35),
    },
    np_biller_icon: {
        width: ms(25),
        height: ms(25),
    },
    np_state_container: {
        flex: 1,
        minHeight: ms(300),
        alignItems: 'center',
        justifyContent: 'center',
    },
});
