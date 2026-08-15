/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Local Import */
import { WalletSkeletonStyles as styles } from './styles';

/**Main Export */
const WalletSkeleton = () => (
    <View style={styles.container}>
        <View style={styles.walletCard}>
            <View style={styles.balanceCopy}>
                <Skeleton width={126} height={14} borderRadius={5} />
                <Skeleton
                    width={166}
                    height={36}
                    borderRadius={8}
                    style={styles.amountSkeleton}
                />
                <Skeleton
                    width={70}
                    height={24}
                    borderRadius={20}
                    style={styles.activeSkeleton}
                />
            </View>
            <Skeleton width={108} height={108} borderRadius={28} />
        </View>

        <View style={styles.actionRow}>
            {[1, 2].map((item) => (
                <View key={item} style={styles.actionCard}>
                    <Skeleton width={35} height={35} borderRadius={11} />
                    <View style={styles.actionCopy}>
                        <Skeleton width={68} height={13} borderRadius={5} />
                        <Skeleton
                            width={82}
                            height={9}
                            borderRadius={4}
                            style={styles.actionSubtext}
                        />
                    </View>
                </View>
            ))}
        </View>

        <View style={styles.summaryCard}>
            <View style={styles.sectionHeading}>
                <Skeleton width={4} height={28} borderRadius={100} />
                <View style={styles.headingCopy}>
                    <Skeleton width={112} height={14} borderRadius={5} />
                    <Skeleton width={138} height={9} borderRadius={4} />
                </View>
            </View>
            <View style={styles.summaryRow}>
                {[1, 2].map((item) => (
                    <View key={item} style={styles.summaryAmountCard}>
                        <Skeleton width={35} height={35} borderRadius={18} />
                        <View style={styles.summaryCopy}>
                            <Skeleton width={68} height={9} borderRadius={4} />
                            <Skeleton
                                width={58}
                                height={14}
                                borderRadius={5}
                                style={styles.summaryValue}
                            />
                        </View>
                    </View>
                ))}
            </View>
            <Skeleton width="100%" height={36} borderRadius={12} />
        </View>

        <View style={styles.historyCard}>
            <Skeleton width={40} height={40} borderRadius={12} />
            <View style={styles.historyCopy}>
                <Skeleton width={92} height={12} borderRadius={5} />
                <Skeleton
                    width={156}
                    height={9}
                    borderRadius={4}
                    style={styles.historyText}
                />
            </View>
            <Skeleton width={28} height={28} borderRadius={10} />
        </View>

        <View style={styles.transactionHeader}>
            <View style={styles.sectionHeading}>
                <Skeleton width={4} height={28} borderRadius={100} />
                <View style={styles.headingCopy}>
                    <Skeleton width={108} height={14} borderRadius={5} />
                    <Skeleton width={78} height={9} borderRadius={4} />
                </View>
            </View>
            <Skeleton width={58} height={25} borderRadius={20} />
        </View>

        <View style={styles.transactionsList}>
            {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.transactionItem}>
                    <Skeleton width={40} height={40} borderRadius={12} />
                    <View style={styles.transactionContent}>
                        <Skeleton width="62%" height={12} borderRadius={5} />
                        <Skeleton
                            width={102}
                            height={9}
                            borderRadius={4}
                            style={styles.transactionSubText}
                        />
                    </View>
                    <View style={styles.transactionRight}>
                        <Skeleton width={62} height={14} borderRadius={5} />
                        <Skeleton width={24} height={24} borderRadius={8} />
                    </View>
                </View>
            ))}
        </View>
    </View>
);

export default WalletSkeleton;
