import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Skeleton } from '@comp/skeleton';
import { colors, ms } from '@theme';

const ServiceItemSkeleton = () => (
    <View style={styles.serviceItem}>
        <Skeleton width={52} height={52} borderRadius={18} />
        <Skeleton width={48} height={11} borderRadius={4} />
    </View>
);

const ServiceSectionSkeleton = ({ titleWidth }: { titleWidth: number }) => (
    <View style={styles.section}>
        <View style={styles.sectionHeader}>
            <View style={styles.headingLeft}>
                <Skeleton width={4} height={18} borderRadius={10} />
                <Skeleton width={titleWidth} height={16} borderRadius={5} />
            </View>
            <Skeleton width={55} height={24} borderRadius={12} />
        </View>
        <View style={styles.serviceGrid}>
            {Array.from({ length: 8 }, (_, index) => (
                <ServiceItemSkeleton key={index} />
            ))}
        </View>
    </View>
);

export const HomeSkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            <Skeleton width="100%" height={220} borderRadius={0} />

            <View style={styles.innerContent}>
                <ServiceSectionSkeleton titleWidth={78} />

                <View style={styles.bannerSection}>
                    <Skeleton width="100%" height={96} borderRadius={18} />
                </View>

                <ServiceSectionSkeleton titleWidth={125} />

                <View style={styles.footer}>
                    <View style={styles.footerDivider} />
                    <Skeleton width={28} height={28} borderRadius={14} />
                    <View style={styles.footerDivider} />
                </View>
                <Skeleton
                    width={130}
                    height={12}
                    borderRadius={5}
                    style={styles.footerText}
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: ms(24),
        backgroundColor: colors.np_white,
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
        flexWrap: 'wrap',
        rowGap: ms(14),
        paddingHorizontal: ms(8),
    },
    serviceItem: {
        width: '25%',
        alignItems: 'center',
        gap: ms(8),
        paddingVertical: ms(2),
    },
    bannerSection: {
        marginHorizontal: ms(16),
        marginVertical: ms(12),
    },
    footer: {
        marginTop: ms(32),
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
    footerText: {
        alignSelf: 'center',
        marginTop: ms(8),
    },
});
