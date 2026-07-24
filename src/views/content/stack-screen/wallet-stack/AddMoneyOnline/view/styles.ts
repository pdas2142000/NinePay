import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../../theme';

export const AddMoneyOnlineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_deposit_form: {
        marginTop: ms(20),
        marginBottom: ms(-10),
    },
    np_form_content_box: {
        flexGrow: 1,
    },
    np_qr_footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(5),
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_qr_footer_text: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        lineHeight: ms(18),
    },
    np_qr_footer_box: {
        gap: ms(15),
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
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: ms(16),
        marginTop: ms(30),
    },
    np_amountCard: {
        width: '30%',
        height: ms(65),
        borderRadius: ms(14),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
        backgroundColor: colors.np_white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_customCard: {
        width: '31.5%',
    },
    np_amountCardActive: {
        borderColor: colors.np_primary, // only border changes
        borderWidth: ms(1),
    },
    np_iconWrapper: {
        width: ms(25),
        height: ms(25),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '1A',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ms(3),
    },
    np_customText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_amountText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
});
