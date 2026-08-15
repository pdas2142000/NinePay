/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const NotificationStyles = StyleSheet.create({
    container: {
        gap: ms(12),
    },
    card: {
        minHeight: ms(72),
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '10',
        borderRadius: ms(16),
        paddingHorizontal: ms(12),
        paddingVertical: ms(11),
        gap: ms(11),
    },
    content: {
        flex: 1,
        gap: ms(5),
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    message: {
        marginTop: ms(1),
    },
});
