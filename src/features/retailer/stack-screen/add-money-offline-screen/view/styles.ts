/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const AddMoneyOfflineScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
    },
    np_wrapper: {
        flexGrow: 1,
    },
    np_bank_section: {
        marginTop: ms(22),
        gap: ms(12),
    },
    np_bank_loader: {
        minHeight: ms(120),
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
    },
    np_bank_list: {
        gap: ms(10),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_deposit_form: {
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_form_content: {
        gap: ms(12),
    },
    np_notice_card: {
        marginTop: ms(12),
        marginBottom: ms(16),
    },
    np_slip_form: {
        padding: ms(16),
        gap: ms(16),
    },
    np_footer: {
        paddingTop: ms(10),
        paddingHorizontal: ms(16),
        backgroundColor: colors.np_white,
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.25)',
    },
});
