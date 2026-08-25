/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { DetailsType } from '../../model/details.model';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { DetailsSkeletonStyles as styles } from './styles';

/**Types */
interface DetailsSkeletonProps {
    type: DetailsType;
}

/** Main Export */
const DetailsSkeleton: React.FC<DetailsSkeletonProps> = ({ type }) => {
    const isShopDetails = type === 'SHOP_DETAILS';

    return (
        <View>
            <View style={styles.sectionHeading}>
                <Skeleton width={4} height={28} borderRadius={100} />
                <View style={styles.headingCopy}>
                    <Skeleton
                        width={isShopDetails ? 116 : 142}
                        height={14}
                        borderRadius={5}
                    />
                    <Skeleton width={154} height={9} borderRadius={4} />
                </View>
            </View>
            <View style={[styles.card, styles.identityCard]}>
                <View style={styles.row}>
                    <Skeleton width={32} height={32} borderRadius={10} />
                    <Skeleton width={'55%'} height={18} />
                </View>
                <View style={styles.row}>
                    <Skeleton width={32} height={32} borderRadius={10} />
                    <Skeleton width={'45%'} height={18} />
                </View>
                <View style={styles.row}>
                    <Skeleton width={32} height={32} borderRadius={10} />
                    <Skeleton width={'70%'} height={18} />
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.grid}>
                    {Array.from({ length: isShopDetails ? 6 : 9 }).map(
                        (_, index) => (
                            <View key={index} style={styles.gridItem}>
                                <View style={styles.infoLabelRow}>
                                    <Skeleton
                                        width={4}
                                        height={4}
                                        borderRadius={2}
                                    />
                                    <Skeleton
                                        width={62}
                                        height={10}
                                        borderRadius={4}
                                    />
                                </View>
                                <Skeleton
                                    width={
                                        index % 3 === 0
                                            ? '68%'
                                            : index % 3 === 1
                                                ? '82%'
                                                : '92%'
                                    }
                                    height={14}
                                    borderRadius={5}
                                    style={styles.infoValue}
                                />
                            </View>
                        ),
                    )}
                </View>
                <View style={styles.addressItem}>
                    <View style={styles.infoLabelRow}>
                        <Skeleton width={4} height={4} borderRadius={2} />
                        <Skeleton width={62} height={10} borderRadius={4} />
                    </View>
                    <Skeleton
                        width={'88%'}
                        height={14}
                        borderRadius={5}
                        style={styles.infoValue}
                    />
                    <Skeleton
                        width={'68%'}
                        height={14}
                        borderRadius={5}
                        style={styles.addressLine}
                    />
                </View>
            </View>
            {isShopDetails && (
                <View style={styles.documentsSection}>
                    <View style={styles.sectionHeading}>
                        <Skeleton width={4} height={28} borderRadius={100} />
                        <View style={styles.headingCopy}>
                            <Skeleton
                                width={114}
                                height={14}
                                borderRadius={5}
                            />
                            <Skeleton width={132} height={9} borderRadius={4} />
                        </View>
                    </View>
                    <View style={styles.card}>
                        {[1, 2, 3].map((item) => (
                            <View key={item} style={styles.documentItem}>
                                <View style={styles.documentLeft}>
                                    <Skeleton
                                        width={40}
                                        height={40}
                                        borderRadius={11}
                                    />
                                    <View style={styles.documentCopy}>
                                        <Skeleton width={120} height={16} />
                                        <Skeleton
                                            width={100}
                                            height={12}
                                            style={{ marginTop: 8 }}
                                        />
                                    </View>
                                </View>
                                <Skeleton
                                    width={32}
                                    height={32}
                                    borderRadius={10}
                                />
                            </View>
                        ))}
                    </View>
                </View>
            )}
        </View>
    );
};

export default DetailsSkeleton;