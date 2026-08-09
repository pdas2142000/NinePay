import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../../theme';

export const DocumentScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
    },
    np_box_button: {
        width: ms(32),
        height: ms(32),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
    },

    container: { flex: 1, padding: 16 },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        marginVertical: 8,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 2,
    },
    title: { fontSize: 16, fontWeight: '600' },
    downloadedContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    tag: {
        backgroundColor: '#4CAF50',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 4,
    },
    tagText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
    deleteText: { color: '#F44336', fontSize: 14, fontWeight: '500' },
    button: {
        backgroundColor: '#2196F3',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 4,
    },
    buttonText: { color: '#fff', fontSize: 14 },
});
