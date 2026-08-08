import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../../../theme';

export const TransactionHistoryScreenStyles = StyleSheet.create({
    np_container: {
        backgroundColor: colors.np_background,
        gap: ms(20),
        padding: ms(16),
    },
    np_detail_wrapper: {
        gap: ms(20),
    },
    np_status_box: {
        borderRadius: ms(15),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
        backgroundColor: colors.np_white,
        padding: ms(15),
        position: 'relative',
        overflow: 'hidden',
    },
    np_image_box: {
        width: ms(100),
        height: ms(100),
        overflow: 'hidden',
        alignSelf: 'center',
    },
    np_status_text: {
        fontSize: ms(20),
        fontFamily: haddingFonts.Font_600,
        color: colors.np_green,
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_status_info_box: {
        marginTop: ms(10),
        gap: ms(7),
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(2),
    },
    np_amount_text: {
        fontSize: ms(32),
        fontFamily: fonts.Font_700,
        color: colors.np_text,
        textAlign: 'center',
        marginTop: ms(-4),
    },
    np_date_box: {
        backgroundColor: colors.np_green + '0D',
        borderColor: colors.np_green + '0D',
        borderWidth: ms(1),
        borderRadius: ms(100),
        paddingVertical: ms(4),
        paddingHorizontal: ms(15),
        alignSelf: 'center',
    },
    np_date_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_green,
        textAlign: 'center',
    },
    np_devider: {
        width: '100%',
        height: ms(1.5),
        backgroundColor: colors.np_text + '0D',
        marginVertical: ms(10),
    },
    np_wallet_updated_money_box: {
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_green + '0D',
        backgroundColor: colors.np_green + '08',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
    },
    np_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1.5),
        borderColor: colors.np_green + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_info_text_box: {
        flexShrink: 1,
    },
    np_info_title_text: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
    },
    np_info_sub_text: {
        color: colors.np_green,
        fontSize: ms(22),
        fontFamily: fonts.Font_700,
        marginTop: ms(-3),
    },
    np_info_sub_box: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_overlay: {
        ...StyleSheet.absoluteFill,
    },

    np_account_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    np_remarks_container: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: ms(6),
    },

    np_status_lable: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },

    np_status_value: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },

    np_remarks_value: {
        width: '100%',
        lineHeight: ms(20),
        textAlign: 'left',
    },

    //download buttons
    np_action_button_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(16),
        marginTop: ms(-18),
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

    //help section
    np_help_box: {
        alignItems: 'center',
    },
    np_help_text: {
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
        color: colors.np_primary,
        textAlign: 'center',
    },
    np_help_sub_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        color: colors.np_text + '80',
        textAlign: 'center',
    },
    np_contact_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: ms(10),
    },
    np_contact_button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(6),
    },
    np_contact_icon_box: {
        width: ms(28),
        height: ms(28),
        borderRadius: ms(100),
        overflow: 'hidden',
        borderWidth: ms(1.5),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_line: {
        width: ms(1.5),
        height: ms(25),
        backgroundColor: colors.np_text + '1A',
    },
    np_contact_button_text: {
        color: colors.np_text,
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        flexShrink: 1,
        lineHeight: ms(18),
    },
    np_contact_button_subtext: {
        color: colors.np_text + '80',
        fontSize: ms(12),
        fontFamily: fonts.Font_500,
        flexShrink: 1,
        lineHeight: ms(18),
    },
});
