import React from 'react';
import { ScrollView, View } from 'react-native';
import { Skeleton } from '../../../../../components/common/skeleton/Skeleton';
import { HistorySkeletonStyles as styles } from './styles';

const HistorySkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                <View key={item} style={styles.card}>
                    {/* Left Icon */}
                    <Skeleton width={44} height={44} borderRadius={12} />

                    {/* Center Content */}
                    <View style={styles.content}>
                        <Skeleton width={120} height={18} borderRadius={4} />

                        <Skeleton
                            width={140}
                            height={14}
                            borderRadius={4}
                            style={styles.subText}
                        />
                    </View>

                    {/* Right Content */}
                    <View style={styles.rightContent}>
                        <Skeleton width={70} height={18} borderRadius={4} />

                        <Skeleton
                            width={90}
                            height={14}
                            borderRadius={4}
                            style={styles.subText}
                        />
                    </View>
                </View>
            ))}
        </ScrollView>
    );
};

export default HistorySkeleton;
