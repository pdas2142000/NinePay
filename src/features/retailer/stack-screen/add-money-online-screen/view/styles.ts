import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const AddMoneyOnlineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_deposit_form: {
        marginTop: ms(20),
        marginBottom: ms(-10),
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
        padding: ms(11),
        gap: ms(15),
    },
    np_form_box: {
        gap: ms(10),
    },
    np_form_content_box: {
        flexGrow: 1,
    },
    np_qr_footer_box: {
        // gap: ms(15),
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
});
