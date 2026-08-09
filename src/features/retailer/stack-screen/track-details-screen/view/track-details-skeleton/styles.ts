import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../../../theme';

export const TrackDetailsSkeletonStyles = StyleSheet.create({
    container: {},

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(16),
    },

    mt: {
        marginTop: ms(14),
    },
    mb: {
        marginBottom: ms(20),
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
});
