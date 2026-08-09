import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../../theme';

export const AddMoneyOptionsStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
    },
    np_wallet_options_box: {
        gap: ms(10),
        marginTop: ms(18),
    },
    np_wallet_options_header_box: {
        marginTop: ms(15),
        gap: ms(10),
    },
    np_wallet_options_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_info_list: {
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        overflow: 'hidden',
        padding: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_list_left_box: {
        gap: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    np_list_right_box: {
        flexShrink: 1,
        gap: ms(3),
    },
    np_list_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_list_title: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
    },
    np_ac_info: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
    },
    np_list_description: {
        color: colors.np_primary,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_list_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        backgroundColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingHorizontal: ms(5),
        alignSelf: 'flex-start',
    },
    np_action_modal: {
        padding: ms(16),
        gap: ms(12),
    },

    /**Deposit bank info */
    np_modal_desc: {
        fontSize: ms(15),
        lineHeight: ms(22),
        fontFamily: fonts.Font_500,
        color: colors.np_primary,
    },

    np_section_title: {
        marginTop: ms(8),
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },

    np_bullet: {
        fontSize: ms(14),
        lineHeight: ms(22),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
    },

    /**Company account design */
    np_company_account_wrapper: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
    },
    np_account_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(10),
    },
    np_image_box: {
        width: ms(50),
        height: ms(50),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },
    np_bank_name: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        textTransform: 'capitalize',
    },
    np_bank_wrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_bank_details: {
        gap: ms(1),
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_account_no: {
        letterSpacing: ms(2),
    },
    np_button_wrapper: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        borderRadius: ms(15),
        margin: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: ms(5),
        height: ms(55),
    },
    np_copy_button: {
        width: ms(35),
        height: ms(35),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(100),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
    },

    np_action_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '45%',
        height: '100%',
        gap: ms(5),
    },
    np_action_title: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_divider: {
        height: 40,
        width: 1,
        backgroundColor: colors.np_primary + '0D',
    },
});
