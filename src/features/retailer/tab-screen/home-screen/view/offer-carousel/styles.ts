/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms, spacing } from '@theme';

export const OfferCarouselStyles = StyleSheet.create({
    np_section: {
        marginTop: ms(22),
        marginBottom: ms(20),
        paddingHorizontal: spacing.md,
    },
    np_heading_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(11),
    },
    np_heading_accent: {
        width: ms(4),
        height: ms(28),
        borderRadius: ms(4),
        backgroundColor: colors.np_primary,
    },
    np_heading: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
    np_heading_caption: {
        marginTop: ms(1),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
    np_offer_card: {
        width: '100%',
        aspectRatio: 2.75,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: ms(16),
        backgroundColor: colors.np_background_secondary,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        shadowColor: colors.np_primary_dark,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    np_offer_image: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: '100%',
    },
    np_indicator_container: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: ms(8),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: ms(4),
    },
    np_indicator: {
        width: ms(6),
        height: ms(6),
        borderRadius: ms(3),
        backgroundColor: colors.np_white + '80',
    },
    np_active_indicator: {
        width: ms(18),
        backgroundColor: colors.np_white,
    },
});
