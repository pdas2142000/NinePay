/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const RechargeAndBillServiceStyles = StyleSheet.create({
    np_service_card_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(20),
        padding: ms(11),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
    },
    np_service_header_card_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
        color: colors.np_primary,
        marginTop: ms(20),
        marginBottom: ms(13),
    },
});
