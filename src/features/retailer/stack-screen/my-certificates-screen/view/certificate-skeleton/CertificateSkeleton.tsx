/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { CertificateSkeletonStyles as styles } from './styles';

const CertificateItemSkeleton = () => (
    <View style={styles.np_card}>
        <Skeleton width={42} height={42} borderRadius={13} />

        <View style={styles.np_copy}>
            <View style={styles.np_title_row}>
                <Skeleton width="48%" height={13} borderRadius={5} />
                <Skeleton width={34} height={17} borderRadius={8} />
            </View>
            <Skeleton width="42%" height={10} borderRadius={4} />
        </View>

        <Skeleton width={34} height={34} borderRadius={11} />
    </View>
);

const CertificateSkeleton = () => (
    <View style={styles.np_container}>
        {Array.from({ length: 5 }).map((_, index) => (
            <CertificateItemSkeleton key={index} />
        ))}
    </View>
);

export default CertificateSkeleton;
