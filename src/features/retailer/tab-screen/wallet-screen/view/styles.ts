/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms, spacing } from '@theme';

export const WalletScreenStyles = StyleSheet.create({
    np_screen: {
        flex: 1,
    },
    np_status_bar_scrim: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: colors.np_white,
    },
    np_container: {
        flex: 1,
        paddingTop: ms(16),
    },
    np_content: {
        flex: 1,
        paddingHorizontal: spacing.md,
        marginTop: ms(16),
    },
    np_info_box: {
        marginTop: ms(18),
        marginBottom: ms(2),
    },
    np_services_box: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.md,
    },
    np_box: {
        backgroundColor: colors.np_white,
        borderRadius: ms(20),
        borderWidth: 1,
        borderColor: colors.np_text + '26',
        width: '48%',
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(10),
        gap: ms(10),
        position: 'relative',
        overflow: 'hidden',
    },
    np_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_green + '1A',
        borderColor: colors.np_green + '26',
        borderWidth: ms(1),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_payout_box: {
        backgroundColor: colors.np_orange + '1A',
        borderColor: colors.np_orange + '26',
    },
    np_reserved_amount_box: {
        backgroundColor: colors.np_primary + '1A',
        borderRadius: ms(100),
        borderWidth: ms(1),
        borderColor: colors.np_primary + '26',
        paddingVertical: ms(5),
        paddingHorizontal: ms(10),
        gap: ms(10),
        alignSelf: 'center',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: ms(-1),
    },
    np_payin_left: {
        marginLeft: ms(-10),
        backgroundColor: colors.np_green + '1A',
        borderColor: colors.np_green + '26',
    },
    np_reserved_amount_text: {
        color: colors.np_green,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_payout_text_box: {
        backgroundColor: colors.np_orange + '1A',
        borderColor: colors.np_orange + '26',
    },
    np_payout_text: {
        color: colors.np_orange,
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        marginTop: -ms(4),
    },
    np_service_amount: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(18),
        marginTop: -ms(3),
    },
    np_transactions_list_container: {
        gap: ms(10),
    },
    np_transactions_header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: ms(15),
    },

    /**Transactions Styles */
    np_transactions_box: {
        marginTop: ms(22),
        marginBottom: ms(12),
    },
    np_list_right_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(1),
    },
    np_list_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
    },
    np_dot: {
        width: ms(4),
        height: ms(4),
        borderRadius: ms(3),
        backgroundColor: colors.np_text + '99',
    },
    np_icon_dot: {
        width: ms(5),
        height: ms(5),
        borderRadius: ms(100),
        backgroundColor: colors.np_text,
        marginBottom: ms(-2),
    },
    np_issue_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(3),
    },
    np_issue_date_time: {
        color: colors.np_text + '99',
        fontSize: ms(10),
        fontFamily: fonts.Font_600,
    },
    np_list_title: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_list_description: {
        color: colors.np_text + '99',
        fontSize: ms(12),
        fontFamily: fonts.Font_400,
    },

    np_amount: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_cancelled_badge: {
        paddingHorizontal: ms(7),
        paddingVertical: ms(3),
        borderRadius: ms(8),
        backgroundColor: colors.np_error + '0D',
    },
    np_cancelled_text: {
        color: colors.np_error + 'CC',
        fontSize: ms(9),
        fontFamily: fonts.Font_600,
    },
});
