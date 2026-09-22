/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletOptionsStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
    },
    np_wallet_options_box: {
        gap: ms(12),
        marginTop: ms(22),
        flexGrow: 1,
    },
    np_options_list: {
        gap: ms(12),
    },
    np_wallet_options_header_box: {
        marginTop: ms(24),
        gap: ms(12),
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
    np_ac_info: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
    },
    np_list_description: {
        color: colors.np_primary,
        fontSize: ms(9),
        fontFamily: fonts.Font_600,
    },
    np_list_info_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        backgroundColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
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
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        overflow: 'hidden',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_bank_selector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        backgroundColor: colors.np_white,
    },
    np_detail_row: {
        minHeight: ms(64),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
    },
    np_image_box: {
        width: ms(44),
        height: ms(44),
        flexShrink: 0,
        borderRadius: ms(13),
        overflow: 'hidden',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '08',
        padding: ms(3),
    },
    np_bank_name: {
        color: colors.np_text,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        textTransform: 'capitalize',
    },
    np_bank_label: {
        color: colors.np_primary,
        fontSize: ms(7.5),
        fontFamily: fonts.Font_600,
        letterSpacing: ms(0.35),
    },
    np_bank_wrapper: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_account_type: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_bank_details: {
        flex: 1,
        gap: ms(2),
        minWidth: 0,
    },
    np_select_action: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ms(8),
        paddingVertical: ms(5),
        borderRadius: ms(20),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_account_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(6),
    },
    np_expand_action: {
        width: ms(30),
        height: ms(30),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(15),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        backgroundColor: colors.np_primary + '05',
    },
    np_chevron_expanded: {
        transform: [{ rotate: '180deg' }],
    },
    np_select_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(9),
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_account_no: {
        letterSpacing: ms(2),
    },
    np_account_value: {
        letterSpacing: ms(0.35),
    },
    np_button_wrapper: {
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '05',
        borderRadius: ms(13),
        margin: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: ms(5),
        minHeight: ms(56),
    },
    np_copy_button: {
        width: ms(32),
        height: ms(32),
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(10),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '06',
    },

    np_action_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        minHeight: ms(44),
        gap: ms(7),
        borderRadius: ms(10),
    },
    np_action_icon_box: {
        width: ms(28),
        height: ms(28),
        flexShrink: 0,
        borderRadius: ms(9),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_action_title: {
        fontSize: ms(11),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_divider: {
        height: ms(32),
        width: 1,
        backgroundColor: colors.np_primary + '0D',
    },
});
