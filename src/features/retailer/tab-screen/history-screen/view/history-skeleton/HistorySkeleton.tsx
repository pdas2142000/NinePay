/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Local Import */
import { HistorySkeletonStyles as styles } from './styles';

/**Main Export */
const HistorySkeleton: React.FC = () => (
    <View style={styles.container}>
        <Skeleton width="100%" height={106} borderRadius={18} />

        <View style={styles.heading}>
            <Skeleton width={4} height={28} borderRadius={100} />
            <View style={styles.headingCopy}>
                <Skeleton width={112} height={14} borderRadius={4} />
                <Skeleton width={86} height={9} borderRadius={4} />
            </View>
        </View>

        <View style={styles.list}>
            {[1, 2].map((item) => (
                <View key={item} style={styles.card}>
                    <Skeleton width={42} height={42} borderRadius={13} />
                    <View style={styles.cardCopy}>
                        <Skeleton width={92} height={13} borderRadius={4} />
                        <Skeleton width={156} height={10} borderRadius={4} />
                    </View>
                    <Skeleton width={28} height={28} borderRadius={10} />
                </View>
            ))}
        </View>
    </View>
);

export default HistorySkeleton;
