/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const HistorySkeletonStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    headingCopy: {
        gap: ms(4),
    },
    list: {
        gap: ms(12),
    },
    card: {
        minHeight: ms(72),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    cardCopy: {
        flex: 1,
        gap: ms(7),
    },
});
