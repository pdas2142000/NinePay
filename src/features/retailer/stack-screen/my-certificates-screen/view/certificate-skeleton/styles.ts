/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const CertificateSkeletonStyles = StyleSheet.create({
    np_container: {
        gap: ms(10),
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
    np_copy: {
        flex: 1,
        gap: ms(6),
    },
    np_title_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(7),
    },
});
