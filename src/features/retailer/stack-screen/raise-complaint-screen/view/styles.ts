/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const RaiseComplaintScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_bharat_connect_logo: {
        width: ms(96),
        height: ms(35),
    },
    np_form_card: {
        paddingHorizontal: ms(14),
        paddingTop: ms(14),
        paddingBottom: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_form_container: {
        gap: 0,
    },
});
