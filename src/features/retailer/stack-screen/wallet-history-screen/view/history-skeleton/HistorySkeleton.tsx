/**React Imports */
import React from 'react';
import { ScrollView, View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { HistorySkeletonStyles as styles } from './styles';

const HistorySkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* Cards */}
            {[1, 2, 3, 4, 5, 6].map((item) => (
                <View key={item} style={styles.card}>
                    {/* Left Icon */}
                    <Skeleton width={40} height={40} borderRadius={12} />

                    <View style={styles.cardContent}>
                        <View style={styles.transactionRow}>
                            {/* Center */}
                            <View style={styles.content}>
                                <Skeleton
                                    width={80}
                                    height={18}
                                    borderRadius={4}
                                />

                                <Skeleton
                                    width={130}
                                    height={14}
                                    borderRadius={4}
                                    style={styles.subText}
                                />
                            </View>

                            {/* Right */}
                            <View style={styles.rightContent}>
                                <Skeleton
                                    width={70}
                                    height={20}
                                    borderRadius={4}
                                />

                                <Skeleton
                                    width={110}
                                    height={12}
                                    borderRadius={4}
                                    style={styles.subText}
                                />
                            </View>
                        </View>

                        {/* More information footer */}
                        <View style={styles.footer}>
                            <Skeleton width={95} height={12} borderRadius={4} />
                            <Skeleton width={15} height={15} borderRadius={4} />
                        </View>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

export default HistorySkeleton;
