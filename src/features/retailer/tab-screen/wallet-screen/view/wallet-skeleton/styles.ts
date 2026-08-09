import { StyleSheet } from "react-native";

export const WalletSkeletonStyles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#FFF',
    },

    walletCard: {
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 24,
        padding: 16,
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    amountSkeleton: {
        alignSelf: 'center',
        marginTop: 24,
    },

    reservedAmountSkeleton: {
        alignSelf: 'center',
        marginTop: 16,
    },

    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
    },

    actionItem: {
        alignItems: 'center',
    },

    actionLabel: {
        marginTop: 8,
    },

    balanceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },

    balanceCard: {
        width: '48%',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 20,
        padding: 16,
    },

    balanceTitle: {
        marginTop: 18,
    },

    balanceAmount: {
        marginTop: 16,
    },

    transactionHeader: {
        marginTop: 24,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
    },

    transactionContent: {
        flex: 1,
        marginLeft: 12,
    },

    transactionSubText: {
        marginTop: 8,
    },

    transactionRight: {
        alignItems: 'flex-end',
    },
})
