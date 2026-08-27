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
                <View style={styles.np_top_row}>
                    <View style={styles.np_category_row}>
                        <Skeleton width={42} height={16} borderRadius={8} />
                        <Skeleton width={76} height={13} borderRadius={5} />
                    </View>
                    <Skeleton width={62} height={9} borderRadius={4} />
                </View>

                <View style={styles.np_body}>
                    <View style={styles.np_content}>
                        <Skeleton width="62%" height={12} borderRadius={4} />
                        <Skeleton width="78%" height={9} borderRadius={4} />
                    </View>
                    <View style={styles.np_trailing}>
                        <Skeleton width={72} height={24} borderRadius={12} />
                        <Skeleton width={25} height={25} borderRadius={9} />
                    </View>
                </View>
            </View>
        ))}
    </View>
);

export default HistoryDetailsSkeleton;
