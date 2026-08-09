import React from 'react';
import { ScrollView, View } from 'react-native';
import { Skeleton } from '../../../../../../components/common/skeleton/Skeleton';
import { ProfileSkeletonStyles as styles } from './styles';

const ProfileSkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* Profile Card */}
            <View style={styles.profileCard}>
                <View style={styles.profileTop}>
                    <Skeleton width={80} height={80} borderRadius={40} />

                    <View style={styles.profileInfo}>
                        <Skeleton width={180} height={24} borderRadius={6} />

                        <Skeleton
                            width={150}
                            height={16}
                            borderRadius={4}
                            style={styles.mt8}
                        />
                    </View>
                </View>

                <View style={styles.profileBottom}>
                    <View style={{ flex: 1 }}>
                        <Skeleton width={140} height={18} borderRadius={4} />

                        <Skeleton
                            width={110}
                            height={16}
                            borderRadius={4}
                            style={styles.mt8}
                        />
                    </View>

                    <Skeleton width={90} height={34} borderRadius={18} />
                </View>
            </View>

            {/* Account Section */}
            <View style={styles.sectionCard}>
                <Skeleton
                    width={90}
                    height={22}
                    borderRadius={4}
                    style={styles.sectionTitle}
                />

                <View style={styles.menuItem}>
                    <Skeleton width={140} height={20} borderRadius={4} />

                    <Skeleton width={18} height={18} borderRadius={9} />
                </View>

                <View style={styles.divider} />

                <View style={styles.menuItem}>
                    <Skeleton width={120} height={20} borderRadius={4} />

                    <Skeleton width={18} height={18} borderRadius={9} />
                </View>
            </View>

            {/* Support Section */}
            <View style={styles.sectionCard}>
                <Skeleton
                    width={80}
                    height={22}
                    borderRadius={4}
                    style={styles.sectionTitle}
                />

                <View style={styles.menuItem}>
                    <Skeleton width={130} height={20} borderRadius={4} />

                    <Skeleton width={18} height={18} borderRadius={9} />
                </View>

                <View style={styles.divider} />

                <View style={styles.menuItem}>
                    <Skeleton width={120} height={20} borderRadius={4} />

                    <Skeleton width={18} height={18} borderRadius={9} />
                </View>
            </View>

            {/* Logout Button */}
            <View style={styles.logoutContainer}>
                <Skeleton width={'100%'} height={48} borderRadius={24} />
            </View>
        </ScrollView>
    );
};

export default ProfileSkeleton;
