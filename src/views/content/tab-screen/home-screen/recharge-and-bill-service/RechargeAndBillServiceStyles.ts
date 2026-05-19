import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const RechargeAndBillServiceStyles = StyleSheet.create({
    np_service_card_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(20),
        padding: ms(16),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
    },
    np_wallet_card_shadow: {
        // Android
        elevation: 5,

        // iOS
        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    np_service_header_card_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        color: colors.np_primary,
        marginTop: ms(20),
        marginBottom: ms(13),
    },
});
