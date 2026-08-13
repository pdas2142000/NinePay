import { StyleSheet } from 'react-native';

import { colors, ms } from '@theme';

export const ChangePasswordFormStyles = StyleSheet.create({
    np_content: {
        gap: ms(12),
    },
    np_form_card: {
        paddingHorizontal: ms(14),
        paddingTop: ms(14),
        paddingBottom: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
});
