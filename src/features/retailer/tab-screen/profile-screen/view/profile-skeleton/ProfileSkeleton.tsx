/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Local Import */
import { ProfileSkeletonStyles as styles } from './styles';

const MenuSectionSkeleton = ({
    titleWidth,
    itemWidths,
}: {
    titleWidth: number;
    itemWidths: number[];
}) => (
    <View style={styles.section}>
        <View style={styles.sectionHeading}>
            <Skeleton width={4} height={18} borderRadius={100} />
            <Skeleton width={titleWidth} height={14} borderRadius={5} />
        </View>
        <View style={styles.sectionCard}>
            {itemWidths.map((width, index) => (
                <React.Fragment key={`${width}-${index}`}>
                    <View style={styles.menuItem}>
                        <View style={styles.menuCopy}>
                            <Skeleton
                                width={36}
                                height={36}
                                borderRadius={11}
                            />
                            <Skeleton
                                width={width}
                                height={13}
                                borderRadius={5}
                            />
                        </View>
                        <Skeleton width={26} height={26} borderRadius={13} />
                    </View>
                    {index < itemWidths.length - 1 && (
                        <View style={styles.divider} />
                    )}
                </React.Fragment>
            ))}
        </View>
    </View>
);

const ProfileSkeleton = () => (
    <View style={styles.container}>
        <View style={styles.profileCard}>
            <View style={styles.decorCircleOne} />
            <View style={styles.decorCircleTwo} />
            <View style={styles.decorOrbit}>
                <View style={styles.decorOrbitInner} />
            </View>
            <View style={styles.profileTop}>
                <View style={styles.avatarFrame}>
                    <Skeleton width={72} height={72} borderRadius={36} />
                </View>
                <View style={styles.profileInfo}>
                    <Skeleton width={150} height={18} borderRadius={6} />
                    <Skeleton width={176} height={12} borderRadius={5} />
                    <Skeleton width={68} height={23} borderRadius={100} />
                </View>
            </View>
            <View style={styles.profileBottom}>
                <View style={styles.profileMeta}>
                    <Skeleton width={154} height={22} borderRadius={100} />
                    <Skeleton width={104} height={22} borderRadius={100} />
                </View>
            </View>
        </View>

        <View style={styles.menuContainer}>
            <MenuSectionSkeleton titleWidth={58} itemWidths={[52, 88, 62]} />
            <MenuSectionSkeleton titleWidth={57} itemWidths={[82, 100, 72]} />
            <MenuSectionSkeleton
                titleWidth={38}
                itemWidths={[116, 92, 168, 108]}
            />
        </View>

        <Skeleton
            width="100%"
            height={48}
            borderRadius={24}
            style={styles.logoutButton}
        />
    </View>
);

export default ProfileSkeleton;
