/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { HistoryDetailsSkeletonStyles as styles } from './styles';

const HistoryDetailsSkeleton: React.FC = () => (
    <View style={styles.np_list}>
        {[1, 2, 3, 4, 5].map((item) => (
            <View key={item} style={styles.np_card}>
                <Skeleton width={42} height={42} borderRadius={13} />

                <View style={styles.np_content}>
                    <View style={styles.np_title_row}>
                        <Skeleton width="48%" height={12} borderRadius={4} />
                        <Skeleton width={50} height={18} borderRadius={8} />
                    </View>
                    <Skeleton width="58%" height={9} borderRadius={4} />
                </View>

                <View style={styles.np_trailing}>
                    <Skeleton width={62} height={13} borderRadius={5} />
                    <Skeleton width={28} height={28} borderRadius={10} />
                </View>
            </View>
        ))}
    </View>
);

export default HistoryDetailsSkeleton;
