/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const WalletSkeletonStyles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
        backgroundColor: colors.np_white,
    },
    walletCard: {
        height: ms(160),
        marginTop: 0,
        paddingHorizontal: ms(18),
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '12',
    },
    balanceCopy: {
        flex: 1,
    },
    amountSkeleton: {
        marginTop: ms(7),
    },
    activeSkeleton: {
        marginTop: ms(14),
    },
    actionRow: {
        flexDirection: 'row',
        gap: ms(12),
        marginTop: ms(16),
    },
    actionCard: {
        flex: 1,
        minHeight: ms(68),
        padding: ms(11),
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: ms(15),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    actionCopy: {
        marginLeft: ms(10),
    },
    actionSubtext: {
        marginTop: ms(5),
    },
    summaryCard: {
        marginTop: ms(16),
        padding: ms(14),
        gap: ms(12),
        borderRadius: ms(15),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    headingCopy: {
        gap: ms(4),
    },
    summaryRow: {
        flexDirection: 'row',
        gap: ms(6),
    },
    summaryAmountCard: {
        width: '49%',
        padding: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: ms(13),
        backgroundColor: colors.np_primary + '08',
    },
    summaryCopy: {
        marginLeft: ms(7),
    },
    summaryValue: {
        marginTop: ms(5),
    },
    historyCard: {
        minHeight: ms(70),
        marginTop: ms(18),
        paddingHorizontal: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    historyCopy: {
        flex: 1,
        marginLeft: ms(10),
    },
    historyText: {
        marginTop: ms(5),
    },
    transactionHeader: {
        marginTop: ms(22),
        marginBottom: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    transactionsList: {
        gap: ms(12),
    },
    transactionItem: {
        minHeight: ms(68),
        paddingHorizontal: ms(11),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.np_primary + '10',
        borderRadius: ms(15),
    },
    transactionContent: {
        flex: 1,
        marginLeft: ms(10),
    },
    transactionSubText: {
        marginTop: ms(6),
    },
    transactionRight: {
        alignItems: 'flex-end',
        gap: ms(6),
    },
});
