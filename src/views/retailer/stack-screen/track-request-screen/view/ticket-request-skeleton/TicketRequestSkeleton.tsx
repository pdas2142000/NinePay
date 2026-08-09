import { Skeleton } from '@comp/skeleton/Skeleton';
import { StyleSheet, View } from 'react-native';
import { colors, ms } from '../../../../../../theme';

const TicketSkeletonItem = () => {
    return (
        <View style={styles.card}>
            <View style={styles.leftContent}>
                {/* Category + Date */}
                <Skeleton width={180} height={18} borderRadius={6} />

                {/* Sub title */}
                <Skeleton
                    width={130}
                    height={14}
                    borderRadius={6}
                    style={{ marginTop: 10 }}
                />
            </View>

            {/* Status badge */}
            <Skeleton width={90} height={36} borderRadius={20} />
        </View>
    );
};

const TicketListSkeleton = () => {
    return (
        <View style={styles.container}>
            {Array.from({ length: 10 }).map((_, index) => (
                <TicketSkeletonItem key={index} />
            ))}
        </View>
    );
};

export default TicketListSkeleton;

const styles = StyleSheet.create({
    container: {
        gap: 15,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        backgroundColor: colors.np_background,
        borderRadius: ms(15),
        borderWidth: ms(1),
        borderColor: colors.np_text + '1A',
        paddingHorizontal: ms(16),
        paddingVertical: ms(10),
    },

    leftContent: {
        flex: 1,
    },
});
