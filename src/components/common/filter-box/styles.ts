import { StyleSheet } from 'react-native';

import { colors, ms } from '@theme';

export const FilterBoxStyles = StyleSheet.create({
    np_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_clear_button: {
        backgroundColor: colors.np_error + '0D',
        borderColor: colors.np_error + '0D',
    },
    np_hidden_action: {
        opacity: 0,
    },
});
