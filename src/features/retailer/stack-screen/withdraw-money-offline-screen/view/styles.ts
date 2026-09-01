/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const WithdrawMoneyOfflineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
    },
    np_form_content: {
        flexGrow: 1,
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_footer: {
        padding: ms(12),
        backgroundColor: colors.np_white,
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.25)',
    },
});
