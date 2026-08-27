/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const HistoryDetailsSkeletonStyles = StyleSheet.create({
    np_list: {
        gap: ms(12),
        paddingBottom: ms(24),
    },
    np_card: {
        minHeight: ms(65),
        paddingHorizontal: ms(12),
        paddingVertical: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_content: {
        flex: 1,
        minWidth: 0,
        gap: ms(7),
    },
    np_title_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    np_trailing: {
        flexShrink: 0,
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: ms(6),
    },
});
