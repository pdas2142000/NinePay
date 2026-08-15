/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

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
        position: 'relative',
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
        overflow:"hidden"
    },
    np_cover_box: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
        borderRadius: ms(12),
    },
    np_badge: {
        width: ms(20),
        height: ms(20),
        borderRadius: ms(10),
        backgroundColor: colors.np_white,
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        top: ms(-5),
        right: ms(-10),
    },
});
