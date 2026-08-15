/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletInfoCardStyle = StyleSheet.create({
    np_wallet_card_container: {
        marginTop: 0,
    },
    np_wallet_title_box: {
        gap: ms(5),
        marginBottom: ms(2),
    },
    np_wallet_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(18),
    },
    np_wallet_sub_title: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(13),
    },

    /**Action button */
    np_action_container: {
        flexDirection: 'row',
        gap: ms(12),
        marginTop: ms(16),
    },

    np_action_wrapper: {
        flex: 1,
    },

    np_action_card: {
        minHeight: ms(68),
        borderRadius: ms(15),
        flexDirection: 'row',
        alignItems: 'center',
        padding: ms(11),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_action_circle1: {
        position: 'absolute',
        width: ms(80),
        height: ms(80),
        borderRadius: ms(90),
        top: -35,
        right: -25,
        backgroundColor: colors.np_primary + '05',
    },
    np_action_circle2: {
        position: 'absolute',
        width: ms(60),
        height: ms(60),
        borderRadius: ms(70),
        bottom: -30,
        left: -25,
        backgroundColor: colors.np_primary + '04',
    },
    np_action_icon: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(11),
        backgroundColor: colors.np_primary + '08',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    np_action_title_box: {
        flex: 1,
        marginLeft: ms(10),
    },
    np_action_title: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    np_action_subtext: {
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },

    // Balance summary
    np_summary_card: {
        marginTop: ms(16),
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        padding: ms(14),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },

    np_summary_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(10),
    },
    np_summary_container: {
        gap: ms(13),
    },

    np_summary_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(6),
    },
    np_summary_amount_card: {
        borderRadius: ms(13),
        flexDirection: 'row',
        alignItems: 'center',
        padding: ms(8),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        gap: ms(2),
        width: '48%',
    },
    np_amount_icon_box: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(23),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        backgroundColor: colors.np_primary + '1A',
    },
    np_amount_icon_box_locked: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(23),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.np_orange + '0D',
        backgroundColor: colors.np_orange + '1A',
    },
    np_summary_action_title_box: {
        marginLeft: ms(5),
    },
    np_summary_amount_title: {
        color: colors.np_primary,
        fontFamily: fonts.Font_700,
        fontSize: ms(14),
    },
    np_summary_amount_subtext: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },

    np_summary_note: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: ms(8),
        paddingVertical: ms(6),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        gap: ms(10),
        marginBottom: ms(7),
    },

    np_summary_note_text: {
        color: colors.np_text + '80',
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        lineHeight: ms(17),
        flexShrink: 1,
    },
});
