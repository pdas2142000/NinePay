/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const WalletBannerStyles = StyleSheet.create({
    np_header_banner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: ms(160),
        borderRadius: ms(15),
        overflow: 'hidden',
        paddingVertical: ms(10),
        marginTop: ms(15),
        position: 'relative',
        boxShadow: '0px 6px 18px rgba(7, 13, 91, 0.14)',
    },
    np_content_overlay: {
        ...StyleSheet.absoluteFill,
        position: 'absolute',
        zIndex: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(18),
    },

    np_circle1: {
        position: 'absolute',
        zIndex: 1,
        width: ms(180),
        height: ms(180),
        borderRadius: ms(180),
        backgroundColor: 'rgba(255,255,255,0.08)',
        top: -80,
        right: -60,
    },

    np_circle2: {
        position: 'absolute',
        zIndex: 1,
        width: ms(120),
        height: ms(120),
        borderRadius: ms(120),
        backgroundColor: 'rgba(255,255,255,0.06)',
        bottom: -45,
        left: -40,
    },

    np_circle3: {
        position: 'absolute',
        zIndex: 1,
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
        zIndex: 2,
    },

    np_title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
    },

    np_amount: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        maxWidth: '100%',
    },

    np_amount_value: {
        flexShrink: 1,
        fontSize: ms(25),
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

        paddingHorizontal: ms(10),
        paddingVertical: ms(4),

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
    np_blocked_text: {
        color: '#FECDD3',
    },
    np_info_text: {
        marginLeft: ms(6),
        fontFamily: fonts.Font_500,
        color: colors.np_white,
        fontSize: ms(12),
    },
});
