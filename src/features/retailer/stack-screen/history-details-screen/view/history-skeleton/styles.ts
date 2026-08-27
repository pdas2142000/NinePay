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
        minHeight: ms(94),
        padding: ms(12),
        gap: ms(11),
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_top_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(8),
    },
    np_category_row: {
        flex: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(9),
    },
    np_body: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_content: {
        flex: 1,
        minWidth: 0,
        gap: ms(7),
    },
    np_trailing: {
        flexShrink: 0,
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: ms(6),
    },
});
