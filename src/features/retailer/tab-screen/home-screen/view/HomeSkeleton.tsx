/**React Imports */
import React from 'react';
import { StyleSheet, View } from 'react-native';

/**Library */
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { colors, ms } from '@theme';

const ServiceItemSkeleton = () => (
    <View style={styles.serviceItem}>
        <Skeleton width={52} height={52} borderRadius={16} />
        <Skeleton width={46} height={10} borderRadius={4} />
        <Skeleton width={34} height={8} borderRadius={4} />
    </View>
);

const ServiceSectionSkeleton = ({ titleWidth }: { titleWidth: number }) => (
    <View style={styles.section}>
        <View style={styles.sectionHeader}>
            <View style={styles.headingLeft}>
                <Skeleton width={4} height={18} borderRadius={100} />
                <Skeleton width={titleWidth} height={14} borderRadius={5} />
            </View>
            <Skeleton width={56} height={24} borderRadius={100} />
        </View>
        <View style={styles.serviceGrid}>
            {Array.from({ length: 4 }, (_, index) => (
                <ServiceItemSkeleton key={index} />
            ))}
        </View>
    </View>
);

const WalletBannerSkeleton = ({ topInset }: { topInset: number }) => (
    <View style={[styles.walletBanner, { height: ms(238) + topInset }]}>
        <View style={[styles.walletContent, { paddingTop: topInset + ms(13) }]}>
            <View style={styles.walletHeader}>
                <Skeleton width={36} height={36} borderRadius={18} />
                <Skeleton width={34} height={34} borderRadius={11} />
            </View>

            <View style={styles.balanceSection}>
                <View style={styles.balanceCopy}>
                    <Skeleton width={112} height={12} borderRadius={5} />
                    <Skeleton
                        width={148}
                        height={31}
                        borderRadius={7}
                        style={styles.balanceAmount}
                    />
                    <Skeleton
                        width={138}
                        height={22}
                        borderRadius={100}
                        style={styles.reservedAmount}
                    />
                </View>
                <Skeleton width={102} height={102} borderRadius={28} />
            </View>

            <View style={styles.walletFooter}>
                <Skeleton width={112} height={35} borderRadius={100} />
                <Skeleton width={72} height={27} borderRadius={100} />
            </View>
        </View>
        <View style={styles.bannerIndicators}>
            <Skeleton width={18} height={6} borderRadius={3} />
            <Skeleton width={6} height={6} borderRadius={3} />
            <Skeleton width={6} height={6} borderRadius={3} />
            <Skeleton width={6} height={6} borderRadius={3} />
        </View>
    </View>
);

export const HomeSkeleton = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <WalletBannerSkeleton topInset={insets.top} />

            <View style={styles.innerContent}>
                <ServiceSectionSkeleton titleWidth={76} />

                <View style={styles.offerSection}>
                    <Skeleton width="100%" height={124} borderRadius={16} />
                </View>

                <ServiceSectionSkeleton titleWidth={118} />

                <View style={styles.bbpsBanner}>
                    <View style={styles.bbpsCopy}>
                        <Skeleton width={112} height={11} borderRadius={4} />
                        <Skeleton width={82} height={14} borderRadius={5} />
                        <Skeleton width={68} height={9} borderRadius={4} />
                    </View>
                    <Skeleton width="43%" height={76} borderRadius={14} />
                </View>

                <View style={styles.footer}>
                    <View style={styles.footerRow}>
                        <View style={styles.footerDivider} />
                        <Skeleton width={28} height={28} borderRadius={14} />
                        <View style={styles.footerDivider} />
                    </View>
                    <Skeleton width={116} height={12} borderRadius={5} />
                    <Skeleton width={174} height={22} borderRadius={100} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: ms(24),
        backgroundColor: colors.np_white,
    },
    walletBanner: {
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '12',
    },
    walletContent: {
        flex: 1,
        paddingHorizontal: ms(17),
        paddingBottom: ms(13),
    },
    walletHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    balanceSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    balanceCopy: {
        flex: 1,
    },
    balanceAmount: {
        marginTop: ms(7),
    },
    reservedAmount: {
        marginTop: ms(7),
    },
    walletFooter: {
        marginBottom: ms(13),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    bannerIndicators: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(4),
    },
    innerContent: {
        paddingTop: ms(20),
    },
    section: {
        marginBottom: ms(6),
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(16),
        marginBottom: ms(14),
    },
    headingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    serviceGrid: {
        flexDirection: 'row',
        paddingHorizontal: ms(8),
    },
    serviceItem: {
        width: '25%',
        minHeight: ms(86),
        alignItems: 'center',
        gap: ms(5),
        paddingVertical: ms(2),
    },
    offerSection: {
        marginTop: ms(22),
        marginBottom: ms(20),
        marginHorizontal: ms(16),
    },
    bbpsBanner: {
        height: ms(96),
        marginHorizontal: ms(16),
        marginTop: ms(8),
        marginBottom: ms(10),
        paddingHorizontal: ms(15),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: ms(16),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '08',
    },
    bbpsCopy: {
        gap: ms(7),
    },
    footer: {
        alignItems: 'center',
        gap: ms(8),
        marginTop: ms(32),
        marginBottom: ms(24),
    },
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
    },
    footerDivider: {
        width: ms(52),
        height: ms(1),
        backgroundColor: colors.np_primary + '1A',
    },
});
