import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

export const WalletInfoCardStyle = StyleSheet.create({
    np_wallet_card_container: {
        marginTop: ms(16),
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
    np_header_banner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: ms(20),
        overflow: 'hidden',
        paddingHorizontal: ms(18),
        paddingVertical: ms(10),
        marginTop: ms(15),
        position: 'relative',
        shadowColor: colors.np_primary,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.35,
        shadowRadius: 18,
        elevation: 10,
    },

    np_circle1: {
        position: 'absolute',
        width: ms(180),
        height: ms(180),
        borderRadius: ms(180),
        backgroundColor: 'rgba(255,255,255,0.08)',
        top: -80,
        right: -60,
    },

    np_circle2: {
        position: 'absolute',
        width: ms(120),
        height: ms(120),
        borderRadius: ms(120),
        backgroundColor: 'rgba(255,255,255,0.06)',
        bottom: -45,
        left: -40,
    },

    np_circle3: {
        position: 'absolute',
        width: ms(70),
        height: ms(70),
        borderRadius: ms(70),
        backgroundColor: 'rgba(255,255,255,0.10)',
        top: 15,
        right: 70,
    },

    np_banner_left: {
        flex: 1,
        zIndex: 2,
    },
    np_description_box: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginBottom: ms(8),
    },

    np_banner_right: {
        width: ms(120),
        height: ms(120),
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    np_shine: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '-20%',
        width: '40%',
        transform: [{ rotate: '25deg' }],
    },

    np_title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
    },

    np_amount: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    np_amount_value: {
        fontSize: ms(30),
        fontFamily: fonts.Font_700,
        color: colors.np_white,
    },

    np_balance_view: {
        marginLeft: ms(8),

        width: ms(30),
        height: ms(30),
        borderRadius: ms(30),

        justifyContent: 'center',
        alignItems: 'center',

        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.18)',
    },

    np_available_box: {
        alignSelf: 'flex-start',
        marginTop: ms(16),

        flexDirection: 'row',
        alignItems: 'center',

        paddingHorizontal: ms(12),
        paddingVertical: ms(5),

        borderRadius: ms(30),

        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },

    np_available_text: {
        marginLeft: ms(6),
        fontFamily: fonts.Font_600,
        color: '#A7F3D0',
        fontSize: ms(12),
    },

    /**Action button */
    np_action_container: {
        flexDirection: 'row',
        gap: ms(12),
        marginTop: ms(18),
    },

    np_action_wrapper: {
        flex: 1,
    },

    np_action_card: {
        borderRadius: ms(13),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: ms(10),
        overflow: 'hidden',
        shadowColor: colors.np_primary,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
    },
    np_action_circle1: {
        position: 'absolute',
        width: ms(80),
        height: ms(80),
        borderRadius: ms(90),
        top: -35,
        right: -25,
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    np_action_circle2: {
        position: 'absolute',
        width: ms(60),
        height: ms(60),
        borderRadius: ms(70),
        bottom: -30,
        left: -25,
        backgroundColor: 'rgba(255,255,255,0.06)',
    },
    np_action_icon: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(23),
        backgroundColor: 'rgba(255,255,255,0.17)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    np_action_title_box: {
        flex: 1,
        marginLeft: ms(10),
    },
    np_action_title: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    np_action_subtext: {
        color: colors.np_white + 'CC',
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },

    // Balance summary
    np_summary_card: {
        marginTop: ms(16),
        backgroundColor: colors.np_white,
        borderRadius: ms(15),
        paddingVertical: ms(7),
        paddingHorizontal: ms(12),
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.12)',
    },

    np_summary_header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: ms(10),
    },
    np_summary_container: {
        gap: ms(13),
    },

    np_summary_title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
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
        justifyContent: 'center',
        padding: ms(10),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        gap: ms(9),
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
        color: colors.np_primary,
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        lineHeight: ms(17),
        flexShrink: 1,
    },
});
