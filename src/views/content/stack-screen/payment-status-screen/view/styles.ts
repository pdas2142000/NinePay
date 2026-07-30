import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../../../theme';

export const PaymentStatusScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_container_wrapper: {
        flexGrow: 1,
    },
    np_header_text: {
        color: colors.np_text,
        fontFamily: haddingFonts.Font_600,
        fontSize: ms(25),
        textAlign: 'center',
    },
    np_anim_box: {
        width: '100%',
        height: ms(230),
    },
    np_text_box: {
        alignSelf: 'center',
    },
    np_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_transaction_box: {
        marginTop: ms(20),
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
    },

    np_info_wrapper_box: {
        marginTop: ms(20),
        gap: ms(15),
    },
    np_info_box: {
        borderRadius: ms(10),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        padding: ms(7),
    },
    np_success: {
        borderColor: colors.np_green + '0D',
        backgroundColor: colors.np_green + '0D',
    },
    np_failed: {
        borderColor: colors.np_error + '0D',
        backgroundColor: colors.np_error + '0D',
    },
    np_success_border: {
        borderColor: colors.np_green + '0D',
    },
    np_failed_border: {
        borderColor: colors.np_error + '0D',
    },
    np_image_box: {
        width: ms(50),
        height: ms(50),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1.5),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_bank_details: {
        gap: ms(2),
    },
    np_bank_name: {
        color: colors.np_text,
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_status_text: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
    },

    // Acount info design
    np_account_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(12),
    },
    np_status_lable: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_status_value_box: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_status_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_status_value: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_700,
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_button_box: {
        padding: ms(10),
        backgroundColor: colors.np_white,
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
    },
    np_action_button_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: ms(15),
    },
    np_action_button: {
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        padding: ms(5),
    },
    np_action_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1.5),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_action_button_text: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
        lineHeight: ms(18),
    },
});
