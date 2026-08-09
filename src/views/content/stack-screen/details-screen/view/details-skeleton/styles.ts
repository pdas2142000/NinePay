import { StyleSheet } from 'react-native';

export const DetailsSkeletonStyles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ECECEC',
        borderRadius: 16,
        padding: 16,
        marginTop: 16,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 12,
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    gridItem: {
        width: '48%',
        marginBottom: 18,
    },

    documentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F2F2F2',
    },

    documentLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
