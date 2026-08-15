/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { NotificationStyles as styles } from './styles';

const NotificationSkeleton = () => {
    return (
        <View style={styles.container}>
            {Array.from({ length: 7 }).map((_, index) => (
                <NotificationItemSkeleton key={index} />
            ))}
        </View>
    );
};

export default NotificationSkeleton;

const NotificationItemSkeleton = () => (
    <View style={styles.card}>
        <Skeleton width={42} height={42} borderRadius={13} />

        <View style={styles.content}>
            <View style={styles.titleRow}>
                <Skeleton width={'62%'} height={13} borderRadius={5} />
                <Skeleton width={38} height={9} borderRadius={4} />
            </View>
            <Skeleton
                width={'92%'}
                height={11}
                borderRadius={5}
                style={styles.message}
            />
            <Skeleton width={'68%'} height={11} borderRadius={5} />
        </View>

        <Skeleton width={6} height={6} borderRadius={3} />
    </View>
);
