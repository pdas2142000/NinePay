import { Dimensions, StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../theme';
const { width } = Dimensions.get('window');

const CONTAINER_PADDING = 30;
const CARD_GAP = 5;

/**
 * Responsive 4 cards
 */
const CARD_SIZE = (width - CONTAINER_PADDING * 2.8 - CARD_GAP * 4) / 4;

export const ServiceCardStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
        fontSize: ms(10),
        fontFamily: fonts.Font_600,
        color: '#1E1E1E',
        textAlign: 'center',
        maxWidth: CARD_SIZE-10,
    },
});
