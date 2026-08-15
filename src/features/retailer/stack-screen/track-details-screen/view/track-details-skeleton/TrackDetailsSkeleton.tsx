/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { TrackDetailsSkeletonStyles as styles } from './styles';

const SectionHeadingSkeleton = () => (
    <View style={styles.sectionHeading}>
        <Skeleton width={4} height={30} borderRadius={100} />
        <View style={styles.headingCopy}>
            <Skeleton width={126} height={13} borderRadius={5} />
            <Skeleton width={154} height={9} borderRadius={4} />
        </View>
    </View>
);

const TrackDetailsSkeleton = () => (
    <View style={styles.container}>
        <View style={styles.statusCard}>
            <Skeleton width={92} height={30} borderRadius={20} />
            <Skeleton width={116} height={10} borderRadius={4} />
        </View>

        <View style={styles.infoCard}>
            <SectionHeadingSkeleton />
            <View style={styles.row}>
                <Skeleton width="48%" height={62} borderRadius={15} />
                <Skeleton width="48%" height={62} borderRadius={15} />
            </View>
            <Skeleton width="100%" height={64} borderRadius={15} />
        </View>

        <View style={styles.infoCard}>
            <SectionHeadingSkeleton />
            <AttachmentItem />
            <AttachmentItem />
            <AttachmentItem />
        </View>
    </View>
);

export default TrackDetailsSkeleton;

const AttachmentItem = () => (
    <View style={styles.attachmentCard}>
        <Skeleton width={40} height={40} borderRadius={11} />
        <View style={styles.attachmentContent}>
            <Skeleton width="62%" height={12} borderRadius={5} />
            <Skeleton width={52} height={9} borderRadius={4} />
        </View>
        <Skeleton width={27} height={27} borderRadius={9} />
    </View>
);
