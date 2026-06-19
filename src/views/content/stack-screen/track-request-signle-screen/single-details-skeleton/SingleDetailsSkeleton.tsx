import { View } from 'react-native';
import React from 'react';
import { SingleDetailsSkeletonStyles as styles } from './style';
import { Skeleton } from '@comp/skeleton/Skeleton';

const SingleDetailsSkeleton = () => {
    return (
        <View style={styles.container}>
            {/* Issue Information */}
            <Skeleton width={170} height={22} />

            <View style={styles.row}>
                <Skeleton width={'48%'} height={65} />
                <Skeleton width={'48%'} height={65} />
            </View>

            <Skeleton width={'100%'} height={95} style={styles.mt} />

            {/* Attachments */}
            <Skeleton width={150} height={22} style={styles.section} />

            <AttachmentItem />
            <AttachmentItem />
            <AttachmentItem />
        </View>
    );
};

export default SingleDetailsSkeleton;

const AttachmentItem = () => (
    <View style={styles.attachmentCard}>
        <Skeleton width={44} height={44} borderRadius={12} />

        <View style={styles.attachmentContent}>
            <Skeleton width={'55%'} height={16} />
            <Skeleton width={50} height={12} />
        </View>

        <Skeleton width={18} height={18} borderRadius={20} />
    </View>
);
