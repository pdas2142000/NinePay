import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../../../theme';

export const NotificationStyles = StyleSheet.create({
    container: {
        gap: ms(16),
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        paddingHorizontal: ms(10),
        paddingVertical: ms(12),
        gap: ms(12),
    },
    content: {
        flex: 1,
        gap: ms(8),
    },
    message: {
        marginTop: ms(2),
    },
});
