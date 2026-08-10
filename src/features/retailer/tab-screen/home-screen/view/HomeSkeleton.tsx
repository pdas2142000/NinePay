import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Skeleton } from '@comp/skeleton';
import { colors } from '@theme';

const ServiceCard = () => (
    <Skeleton width="20%" height={72} borderRadius={13} />
);

export const HomeSkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* Banner */}
            <Skeleton width="100%" height={220} borderRadius={0} />

            <View style={styles.section}>
                <Skeleton width={90} height={20} borderRadius={6} />

                <View style={styles.cardContainer}>
                    {[...Array(8)].map((_, index) => (
                        <ServiceCard key={index} />
                    ))}
                </View>
            </View>
            <View style={styles.bannerSection}>
                <Skeleton width="100%" height={96} borderRadius={11} />
            </View>
            <View style={styles.section}>
                <Skeleton width={130} height={20} borderRadius={6} />

                <View style={styles.cardContainer}>
                    {[...Array(8)].map((_, index) => (
                        <ServiceCard key={index} />
                    ))}
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: 40,
        backgroundColor: colors.np_white,
    },

    section: {
        paddingHorizontal: 16,
        marginTop: 20,
    },

    bannerSection: {
        paddingHorizontal: 10,
        marginTop: 16,
    },

    cardContainer: {
        marginTop: 16,
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 14,
    },
});
