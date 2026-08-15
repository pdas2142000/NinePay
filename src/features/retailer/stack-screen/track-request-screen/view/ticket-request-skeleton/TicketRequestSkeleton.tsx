/**React Imports */
import React from 'react';
import { StyleSheet, View } from 'react-native';

/**Components */
import { Skeleton } from '@comp/skeleton';

/**Styles */
import { colors, ms } from '@theme';

const TicketSkeletonItem = () => (
    <View style={styles.card}>
        <View style={styles.topRow}>
            <Skeleton width={82} height={21} borderRadius={20} />
            <Skeleton width={62} height={9} borderRadius={4} />
        </View>
        <View style={styles.bodyRow}>
            <View style={styles.copy}>
                <Skeleton width="72%" height={12} borderRadius={5} />
                <Skeleton
                    width="88%"
                    height={9}
                    borderRadius={4}
                    style={styles.hint}
                />
            </View>
            <View style={styles.action}>
                <Skeleton width={76} height={27} borderRadius={20} />
                <Skeleton width={25} height={25} borderRadius={9} />
            </View>
        </View>
    </View>
);

const TicketListSkeleton = () => (
    <View style={styles.container}>
        {Array.from({ length: 7 }).map((_, index) => (
            <TicketSkeletonItem key={index} />
        ))}
    </View>
);

export default TicketListSkeleton;

const styles = StyleSheet.create({
    container: {
        gap: ms(12),
    },
    card: {
        minHeight: ms(94),
        padding: ms(12),
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    bodyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    copy: {
        flex: 1,
    },
    hint: {
        marginTop: ms(6),
    },
    action: {
        alignItems: 'flex-end',
        gap: ms(7),
    },
});
