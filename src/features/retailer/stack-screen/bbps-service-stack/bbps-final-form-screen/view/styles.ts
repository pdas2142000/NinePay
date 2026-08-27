/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const BbpsFinalFormScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
        backgroundColor: colors.np_background,
    },
    np_biller_icon: {
        width: ms(25),
        height: ms(25),
    },
    np_bharat_connect_logo: {
        width: ms(96),
        height: ms(35),
    },
    np_state_container: {
        minHeight: ms(260),
        alignItems: 'center',
        justifyContent: 'center',
    },
});
