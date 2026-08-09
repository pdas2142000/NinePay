import { View } from 'react-native';
import React from 'react';
import { NotificationStyles as styles } from './styles';
import { Skeleton } from '@comp/skeleton/Skeleton';

const NotificationSkeleton = () => {
    return (
        <View style={styles.container}>
            {Array.from({ length: 10 }).map((_, index) => (
                <NotificationItemSkeleton key={index} />
            ))}
        </View>
    );
};

export default NotificationSkeleton;

const NotificationItemSkeleton = () => (
    <View style={styles.card}>
        <Skeleton width={42} height={42} borderRadius={21} />

        <View style={styles.content}>
            <Skeleton width={'70%'} height={18} borderRadius={6} />
            <Skeleton
                width={'90%'}
                height={14}
                borderRadius={6}
                style={styles.message}
            />
        </View>

        <Skeleton width={15} height={15} borderRadius={10} />
    </View>
);
