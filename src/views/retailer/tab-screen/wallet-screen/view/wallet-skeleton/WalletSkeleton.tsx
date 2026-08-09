import React from 'react';
import { ScrollView, View } from 'react-native';
import { Skeleton } from '../../../../../../components/common/skeleton/Skeleton';
import { WalletSkeletonStyles as styles } from './styles';

const WalletSkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* Main Wallet Card */}
            <View style={styles.walletCard}>
                <View style={styles.topRow}>
                    <Skeleton width={130} height={28} borderRadius={14} />
                    <Skeleton width={32} height={32} borderRadius={16} />
                </View>
                <Skeleton
                    width={180}
                    height={42}
                    borderRadius={8}
                    style={styles.amountSkeleton}
                />
                <Skeleton
                    width={170}
                    height={30}
                    borderRadius={20}
                    style={styles.reservedAmountSkeleton}
                />
                <View style={styles.actionRow}>
                    {[1, 2, 3, 4].map((item) => (
                        <View key={item} style={styles.actionItem}>
                            <Skeleton
                                width={75}
                                height={75}
                                borderRadius={18}
                            />
                            <Skeleton
                                width={45}
                                height={12}
                                borderRadius={6}
                                style={styles.actionLabel}
                            />
                        </View>
                    ))}
                </View>
            </View>
            {/* Balance Cards */}
            <View style={styles.balanceContainer}>
                {[1, 2].map((item) => (
                    <View key={item} style={styles.balanceCard}>
                        <Skeleton width={42} height={42} borderRadius={12} />
                        <Skeleton
                            width={120}
                            height={20}
                            borderRadius={10}
                            style={styles.balanceTitle}
                        />
                        <Skeleton
                            width={90}
                            height={30}
                            borderRadius={8}
                            style={styles.balanceAmount}
                        />
                    </View>
                ))}
            </View>
            {/* Recent Transactions Header */}
            <View style={styles.transactionHeader}>
                <Skeleton width={180} height={24} borderRadius={6} />
                <Skeleton width={70} height={24} borderRadius={12} />
            </View>
            {/* Transactions */}
            {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.transactionItem}>
                    <Skeleton width={48} height={48} borderRadius={12} />
                    <View style={styles.transactionContent}>
                        <Skeleton width={120} height={18} borderRadius={4} />
                        <Skeleton
                            width={90}
                            height={14}
                            borderRadius={4}
                            style={styles.transactionSubText}
                        />
                    </View>
                    <View style={styles.transactionRight}>
                        <Skeleton width={70} height={18} borderRadius={4} />
                        <Skeleton
                            width={90}
                            height={14}
                            borderRadius={4}
                            style={styles.transactionSubText}
                        />
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

export default WalletSkeleton;
