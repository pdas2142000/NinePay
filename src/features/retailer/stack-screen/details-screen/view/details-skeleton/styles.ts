/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const DetailsSkeletonStyles = StyleSheet.create({
    sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginBottom: ms(12),
    },
    headingCopy: {
        gap: ms(4),
    },
    card: {
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        padding: ms(14),
        marginBottom: ms(15),
    },
    identityCard: {
        gap: ms(8),
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: ms(38),
        gap: ms(10),
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    gridItem: {
        width: '31.5%',
        minHeight: ms(44),
        marginBottom: ms(8),
        paddingHorizontal: ms(2),
        paddingVertical: ms(4),
    },
    addressItem: {
        minHeight: ms(44),
        paddingHorizontal: ms(2),
        paddingVertical: ms(4),
    },
    infoLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    infoValue: {
        marginTop: ms(7),
    },
    addressLine: {
        marginTop: ms(5),
    },
    documentsSection: {
        marginTop: ms(9),
    },

    documentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: ms(60),
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        marginBottom: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '05',
    },

    documentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    documentCopy: {
        marginLeft: ms(12),
    },
});
