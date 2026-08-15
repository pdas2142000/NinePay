/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { PaymentSuccessSkeletonStyles as styles } from './styles';

const PaymentSuccessSkeleton = () => {
    return (
        <View style={styles.container}>
            {/* Success Icon */}
            <Skeleton
                width={92}
                height={92}
                borderRadius={46}
                style={styles.successIcon}
            />

            {/* Title */}
            <Skeleton
                width={220}
                height={28}
                borderRadius={8}
                style={styles.title}
            />

            {/* Subtitle */}
            <Skeleton
                width={260}
                height={18}
                borderRadius={6}
                style={styles.subtitle}
            />
            <Skeleton width={180} height={18} borderRadius={6} />

            {/* Transaction Details Card */}
            <View style={styles.card}>
                {Array.from({ length: 4 }).map((_, index) => (
                    <View style={styles.row} key={index}>
                        <Skeleton width={90} height={16} borderRadius={5} />

                        <Skeleton width={120} height={16} borderRadius={5} />
                    </View>
                ))}
            </View>

            {/* Security Info */}
            <View style={styles.securityBox}>
                <Skeleton width={45} height={45} borderRadius={25} />

                <Skeleton width={220} height={16} borderRadius={5} />
            </View>

            {/* Action Buttons */}
            <View style={styles.actions}>
                <Skeleton width={160} height={52} borderRadius={14} />

                <Skeleton width={160} height={52} borderRadius={14} />
            </View>
        </View>
    );
};

export default PaymentSuccessSkeleton;
