/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const TrackDetailsSkeletonStyles = StyleSheet.create({
    container: {
        gap: ms(20),
    },
    statusCard: {
        minHeight: ms(68),
        paddingHorizontal: ms(14),
        paddingVertical: ms(12),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: ms(16),
        backgroundColor: colors.np_primary + '06',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    infoCard: {
        padding: ms(14),
        gap: ms(12),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(2),
    },
    headingCopy: {
        gap: ms(4),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: ms(10),
    },
    attachmentCard: {
        minHeight: ms(62),
        paddingHorizontal: ms(11),
        paddingVertical: ms(9),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        borderRadius: ms(13),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    attachmentContent: {
        flex: 1,
        gap: ms(6),
    },
});
