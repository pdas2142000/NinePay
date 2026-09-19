/** React Imports */
import { StyleSheet } from 'react-native';

/** Styles */
import { colors, fonts, ms } from '@theme';

export const BankDetailsScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(32),
        gap: ms(16),
    },

    np_bank_list: {
        gap: ms(16),
        marginTop: ms(10),
    },

    // Add Bank Top Card
    np_add_bank_card: {
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
        gap: ms(12),
    },
    np_add_bank_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
    },
    np_add_bank_icon_box: {
        width: ms(44),
        height: ms(44),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_add_bank_title_box: {
        flex: 1,
        minWidth: 0,
        gap: ms(2),
    },
    np_add_bank_title: {
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
        color: colors.np_text,
    },
    np_add_bank_subtext: {
        fontFamily: fonts.Font_400,
        fontSize: ms(11),
        color: colors.np_text + '80',
    },

    // Section Heading
    np_section_heading: {
        marginTop: ms(4),
        marginBottom: ms(2),
    },

    // Bank Card List Item
    np_bank_card: {
        position: 'relative',
        backgroundColor: colors.np_white,
        borderRadius: ms(16),
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        gap: ms(15),
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_bank_card_top: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_bank_identity_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        flex: 1,
        minWidth: 0,
    },
    np_bank_logo_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(11),
        backgroundColor: colors.np_primary + '0A',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_bank_title_wrapper: {
        flex: 1,
        minWidth: 0,
        gap: ms(2),
    },
    np_bank_name: {
        fontFamily: fonts.Font_700,
        fontSize: ms(13.5),
        color: colors.np_text,
    },
    np_holder_name: {
        fontFamily: fonts.Font_500,
        fontSize: ms(11.5),
        color: colors.np_text + '80',
        textTransform: 'uppercase',
    },
    np_bank_header_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_primary_badge: {
        position: 'absolute',
        top: ms(-11),
        right: ms(14),
        zIndex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(4),
        backgroundColor: colors.np_green,
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        boxShadow: '0px 3px 8px rgba(19, 158, 83, 0.25)',
    },
    np_primary_badge_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_white,
    },
    np_approval_status_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: ms(10),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0A',
    },
    np_approval_status_label: {
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
        color: colors.np_text + '73',
    },
    np_approval_status_badge: {
        paddingHorizontal: ms(8),
        paddingVertical: ms(4),
        borderRadius: ms(8),
    },
    np_approval_status_pending: {
        backgroundColor: colors.np_orange + '1A',
    },
    np_approval_status_approved: {
        backgroundColor: colors.np_green + '1A',
    },
    np_approval_status_rejected: {
        backgroundColor: colors.np_error + '1A',
    },
    np_approval_status_unknown: {
        backgroundColor: colors.np_text + '1A',
    },
    np_approval_status_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(9),
        color: colors.np_text,
    },
    np_expand_button: {
        width: ms(30),
        height: ms(30),
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(8),
        backgroundColor: colors.np_primary + '08',
    },
    np_remove_button: {
        width: ms(30),
        height: ms(30),
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.np_error + '1F',
        borderRadius: ms(8),
        backgroundColor: colors.np_error + '0D',
    },
    np_primary_toggle_row: {
        minHeight: ms(48),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(12),
        paddingHorizontal: ms(12),
        paddingVertical: ms(8),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '05',
    },
    np_primary_toggle_disabled: {
        opacity: 0.45,
    },
    np_primary_toggle_text: {
        flex: 1,
        fontFamily: fonts.Font_600,
        fontSize: ms(12.5),
        color: colors.np_text,
    },

    // Grid details
    np_bank_grid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    np_info_box: {
        flex: 1,
        minWidth: 0,
        minHeight: ms(42),
        paddingHorizontal: ms(2),
        paddingVertical: ms(2),
    },
    np_info_label_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        marginBottom: ms(4),
    },
    np_info_label_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(2),
        backgroundColor: colors.np_primary + 'A6',
    },
    np_info_label: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_text + '73',
    },
    np_info_value: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12.5),
        color: colors.np_text,
    },

    // Address & Branch Container
    np_branch_address_container: {
        minHeight: ms(48),
        borderWidth: 1,
        borderRadius: ms(12),
        borderColor: colors.np_primary + '0D',
        paddingHorizontal: ms(12),
        paddingVertical: ms(8),
        backgroundColor: colors.np_primary + '05',
        gap: ms(4),
    },
    np_branch_address_text: {
        fontFamily: fonts.Font_500,
        fontSize: ms(11.5),
        color: colors.np_text + 'B3',
        lineHeight: ms(16),
    },

    // Bank Card Footer / Timestamp
    np_card_footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: ms(6),
        borderTopWidth: 1,
        borderTopColor: colors.np_primary + '0A',
    },
    np_created_text: {
        fontFamily: fonts.Font_400,
        fontSize: ms(10),
        color: colors.np_text + '60',
    },

    // Empty state container
    np_empty_container: {
        marginTop: ms(10),
        paddingVertical: ms(20),
    },
});
