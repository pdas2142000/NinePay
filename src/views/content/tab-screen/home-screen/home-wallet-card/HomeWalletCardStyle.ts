import { Dimensions, StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

const { width } = Dimensions.get('window');

const CONTAINER_PADDING = 30;
const CARD_GAP = 5;

/**
 * Responsive 4 cards
 */
const CARD_SIZE = (width - CONTAINER_PADDING * 2.8 - CARD_GAP * 4) / 4;

export const HomeWalletCardStyles = StyleSheet.create({
    np_wallet_card_container: {
        backgroundColor: colors.np_white,
        borderRadius: ms(20),
        padding: ms(16),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
        marginTop: ms(25),
    },
    np_wallet_card_shadow: {
        // Android
        elevation: 5,

        // iOS
        shadowColor: colors.np_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },

    np_card_header_box: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },

    np_wallet_card_header: {
        gap: ms(5),
        backgroundColor: colors.np_primary + '0D',
        borderRadius: ms(100),
        paddingVertical: ms(4),
        paddingHorizontal: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },

    np_wallet_card_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
        color: colors.np_primary,
    },

    np_balance_view: {
        position: 'absolute',
        right: 0,
        top: 0,

        width: ms(25),
        height: ms(25),
        borderRadius: ms(100),

        backgroundColor: colors.np_primary + '0D',

        alignItems: 'center',
        justifyContent: 'center',

        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
    np_wallet_card_amount_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
        alignSelf: 'center',
        marginTop: ms(10),
    },
    np_wallet_card_amount: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(35),
        marginTop: ms(-2),
    },

    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: ms(20),
        gap: CARD_GAP,
    },

    actionCard: {
        width: CARD_SIZE,
        aspectRatio: 1,
        backgroundColor: colors.np_primary + '0D',
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '1A',
        gap: ms(5),
    },

    iconContainer: {
        width: 42,
        height: 42,
        borderRadius: 21,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 200, 150, 0.08)',
    },

    actionText: {
        fontSize: ms(11),
        fontFamily: fonts.Font_600,
        color: '#1E1E1E',
        textAlign: 'center',
    },
});
