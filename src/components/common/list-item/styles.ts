import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../theme';

export const ListItemStyles = StyleSheet.create({
    np_list_box: {
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        overflow: 'hidden',
        padding: ms(10),
        gap: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_list_icon_box: {
        width: ms(40),
        height: ms(40),
        borderRadius: ms(12),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
