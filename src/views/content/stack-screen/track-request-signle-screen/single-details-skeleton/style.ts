import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../../theme';

export const SingleDetailsSkeletonStyles = StyleSheet.create({
    container: {},

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(16),
    },

    mt: {
        marginTop: ms(14),
    },

    section: {
        marginTop: ms(28),
        marginBottom: ms(16),
    },

    attachmentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
        borderColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderRadius: ms(15),
        padding: ms(12),
        marginBottom: ms(10),
    },

    attachmentContent: {
        flex: 1,
        marginLeft: ms(12),
        gap: ms(5),
    },

    timeline: {
        gap: ms(5),
        marginTop: ms(10),
    },

    timelineRow: {
        flexDirection: 'row',
        marginBottom: ms(15),
    },

    timelineLeft: {
        width: 42,
        alignItems: 'center',
    },

    timelineLine: {
        width: 2,
        flex: 1,
        backgroundColor: '#ECECF5',
        marginTop: 6,
    },

    activeCircle: {
        opacity: 0.9,
    },
});
