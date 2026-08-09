import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Skeleton } from '../../../../../components/common/skeleton/Skeleton';
import { colors } from '../../../../../theme';

const ServiceCard = () => <Skeleton width={75} height={75} borderRadius={16} />;

export const HomeSkeleton = () => {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* Banner */}
            <Skeleton width="100%" height={220} borderRadius={0} />

            {/* Banking Services */}
            <View style={styles.section}>
                <Skeleton width={180} height={25} borderRadius={8} />

                <View style={styles.cardContainer}>
                    {[...Array(8)].map((_, index) => (
                        <ServiceCard key={index} />
                    ))}
                </View>
            </View>

            {/* Recharge Section */}
            <View style={styles.section}>
                <Skeleton width={220} height={25} borderRadius={8} />

                <View style={styles.cardContainer}>
                    {[...Array(4)].map((_, index) => (
                        <ServiceCard key={index} />
                    ))}
                </View>
            </View>

            {/* Popular Services */}
            <View style={styles.section}>
                <Skeleton width={170} height={25} borderRadius={8} />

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
        marginTop: 24,
    },

    cardContainer: {
        marginTop: 16,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 12,
    },
});
