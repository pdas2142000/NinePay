/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

export const PaymentStatusScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        backgroundColor: colors.np_background,
        paddingBottom: ms(20),
    },
    np_container_wrapper: {
        flexGrow: 1,
    },
    np_details_heading: {
        minHeight: ms(48),
        paddingHorizontal: ms(13),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(9),
        backgroundColor: colors.np_primary + '05',
        borderBottomWidth: 1,
        borderBottomColor: colors.np_primary + '0D',
    },
    np_summary_logo: {
        width: ms(60),
        height: ms(28),
        flexShrink: 0,
    },
    np_header_text: {
        color: colors.np_text,
        fontFamily: headingFonts.Font_600,
        fontSize: ms(25),
        textAlign: 'center',
    },
    np_anim_box: {
        width: '100%',
        height: ms(230),
        marginTop: ms(30),
        marginBottom: ms(-15),
    },
    np_action_box: {
        paddingHorizontal: ms(16),
    },
    np_text_box: {
        width: '100%',
        paddingHorizontal: ms(16),
    },
    np_text: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_bbps_assured_image_box: {
        width: ms(76),
        height: ms(76),
        marginTop: ms(12),
        alignSelf: 'center',
    },
    np_transaction_box: {
        marginTop: ms(18),
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        overflow: 'hidden',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },

    np_info_wrapper_box: {
        marginTop: ms(20),
        gap: ms(10),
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
        minHeight: ms(56),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
    },
    np_status_label: {
        color: colors.np_text + '80',
        fontSize: ms(11),
        fontFamily: fonts.Font_500,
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
        fontFamily: fonts.Font_600,
    },
    np_copy_button: {
        width: ms(30),
        height: ms(30),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(10),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_devider: {
        height: ms(1),
        backgroundColor: colors.np_primary + '0D',
    },
    np_request_id_box: {
        marginTop: ms(12),
        padding: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderRadius: ms(14),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_request_id_content: {
        flex: 1,
        gap: ms(4),
    },
    np_request_id_label: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    np_request_id_value: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        lineHeight: ms(16),
    },
    np_button_box: {
        paddingHorizontal: ms(16),
        paddingVertical: ms(10),
        backgroundColor: colors.np_white,
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0D',
        boxShadow: '0px -3px 12px rgba(7, 13, 91, 0.06)',
    },
    np_status_bar_scrim: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: colors.np_white,
    },

    np_help_heading: {
        marginTop: ms(20),
        marginBottom: ms(12),
    },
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
        gap: ms(10),
    },
});
