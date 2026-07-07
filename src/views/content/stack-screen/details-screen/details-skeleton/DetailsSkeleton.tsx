import { View } from 'react-native';
import React from 'react';
import { DetailsSkeletonStyles as styles } from './styles';
import { Skeleton } from '@comp/skeleton/Skeleton';

const DetailsSkeleton: React.FC = () => {
    return (
        <View>
            <Skeleton width={170} height={22} borderRadius={6} />
            <View style={styles.card}>
                {/* Name */}
                <View style={styles.row}>
                    <Skeleton width={22} height={22} borderRadius={11} />
                    <Skeleton width={'55%'} height={18} />
                </View>
                {/* Phone */}
                <View style={styles.row}>
                    <Skeleton width={22} height={22} borderRadius={11} />
                    <Skeleton width={'45%'} height={18} />
                </View>
                {/* Email */}
                <View style={styles.row}>
                    <Skeleton width={22} height={22} borderRadius={11} />
                    <Skeleton width={'70%'} height={18} />
                </View>
            </View>
            {/* Details Card */}
            <View style={styles.card}>
                <View style={styles.grid}>
                    {Array.from({ length: 6 }).map((_, index) => (
                        <View key={index} style={styles.gridItem}>
                            <Skeleton width={70} height={12} borderRadius={4} />
                            <Skeleton
                                width={110}
                                height={18}
                                borderRadius={5}
                                style={{ marginTop: 8 }}
                            />
                        </View>
                    ))}
                </View>
                <View style={{ marginTop: 16 }}>
                    <Skeleton width={70} height={12} borderRadius={4} />
                    <Skeleton
                        width={'50%'}
                        height={18}
                        borderRadius={5}
                        style={{ marginTop: 8 }}
                    />
                </View>
            </View>
            {/* Document Information */}
            <Skeleton
                width={190}
                height={22}
                borderRadius={6}
                style={{ marginBottom: 16 }}
            />
            <View style={styles.card}>
                {[1, 2, 3].map((item) => (
                    <View key={item} style={styles.documentItem}>
                        <View style={styles.documentLeft}>
                            <Skeleton width={42} height={42} borderRadius={8} />
                            <View style={{ marginLeft: 12 }}>
                                <Skeleton width={120} height={16} />
                                <Skeleton
                                    width={100}
                                    height={12}
                                    style={{ marginTop: 8 }}
                                />
                            </View>
                        </View>
                        <Skeleton width={34} height={34} borderRadius={17} />
                    </View>
                ))}
            </View>
        </View>
    );
};

export default DetailsSkeleton;
