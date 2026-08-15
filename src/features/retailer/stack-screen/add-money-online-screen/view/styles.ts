/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const AddMoneyOnlineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_deposit_form: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
        padding: ms(12),
    },
    np_form_box: {
        gap: ms(10),
    },
    np_form_content_box: {
        flexGrow: 1,
    },
    np_button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_button_text: {
        color: colors.np_white,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_button_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
    },

    /**
     * Quick Amount button
     */
    np_amountContainer: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_amountCard: {
        flex: 1,
        height: ms(35),
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: ms(3),
    },
    np_amountText: {
        fontSize: ms(12),
        fontFamily: fonts.Font_700,
        color: colors.np_primary,
    },

    np_gateway_logo: {
        width: ms(28),
        height: ms(28),
    },
    np_gitway_change_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_payment_notice: {
        marginTop: ms(12),
    },
    np_methord_box: {
        padding: ms(16),
        gap: ms(12),
    },
});
