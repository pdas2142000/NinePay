/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const HistorySkeletonStyles = StyleSheet.create({
    container: {
        paddingVertical: ms(8),
        backgroundColor: colors.np_white,
        flex: 1,
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: ms(10),
        gap: ms(10),
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        marginBottom: ms(15),
    },

    cardContent: {
        flex: 1,
        gap: ms(8),
    },

    transactionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(10),
    },

    content: {
        flex: 1,
    },

    rightContent: {
        alignItems: 'flex-end',
    },

    subText: {
        marginTop: ms(8),
    },

    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTopWidth: ms(1),
        borderTopColor: colors.np_primary + '0D',
        paddingTop: ms(7),
    },
});
