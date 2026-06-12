import { StyleSheet } from 'react-native';

export const HistorySkeletonStyles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: '#FFFFFF',
        flex: 1,
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 14,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        marginBottom: 14,
    },

    content: {
        flex: 1,
        marginLeft: 12,
    },

    rightContent: {
        alignItems: 'flex-end',
    },

    subText: {
        marginTop: 8,
    },
    
});
