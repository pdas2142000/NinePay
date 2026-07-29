import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const PaymentStatusScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_container_wrapper: {},
    np_anim_box: {
        width: '100%',
        height: ms(200),
    },
    np_text_box: {
        alignSelf: 'center',
    },
    np_text: {
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_transaction_box: {
        marginTop: ms(30),
        backgroundColor: colors.np_white,
        borderRadius: ms(10),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
    },

    np_info_wrapper_box: {
        marginTop: ms(20),
    },
    np_info_box: {
        borderRadius: ms(10),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },
});
