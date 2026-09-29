import { StyleSheet } from 'react-native';

import { ms } from '@theme';

export const FilterBoxStyles = StyleSheet.create({
    np_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    np_active_filter: {
        position: 'absolute',
        top: ms(1),
        right: ms(1),
    },
});
