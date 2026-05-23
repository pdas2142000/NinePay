import { StyleSheet } from 'react-native';
import { colors, fonts, ms, spacing } from '../../../../theme';

export const WalletScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_scroll_view: {
        flexGrow: 1,
    },
    np_content: {
        flex: 1,
        paddingHorizontal: spacing.md,
        paddingBottom: ms(40),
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
        backgroundColor: colors.np_primary + '1A',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '26',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_payout_box: {
        backgroundColor: colors.np_green + '1A',
        borderColor: colors.np_green + '26',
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
    np_reserved_amount_text: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_payout_text_box: {
        backgroundColor: colors.np_green + '1A',
        borderColor: colors.np_green + '26',
    },
    np_payout_text: {
        color: colors.np_green,
    },
    np_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
        alignSelf: 'flex-start',
        marginTop: -ms(5),
    },
    np_service_amount: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(20),
    },
    np_transactions_list_container: {
        gap: ms(15),
    },
    np_transactions_header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: ms(15),
    },
    np_box_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_box_button: {
        gap: ms(3),
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingVertical: ms(4),
        paddingHorizontal: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
    np_box_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_primary,
    },
    np_celebration_box: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    np_celebration: {
        width: '100%',
        height: '100%',
    },
});
