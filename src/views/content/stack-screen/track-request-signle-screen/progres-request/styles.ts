import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../../theme';

export const ProgresRequestStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: ms(15),
    },

    left: {
        alignItems: 'center',
        marginLeft: ms(13),
    },

    iconWrapper: {
        width: ms(35),
        height: ms(35),
        borderRadius: ms(100),
        borderWidth: 1,
        borderColor: colors.np_text + '0D',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_white,
        zIndex: 1,
    },

    icon: {
        color: 'white',
    },
    activeIcon: {
        backgroundColor: colors.np_primary,
        borderColor: colors.np_primary,
    },

    line: {
        width: ms(2.5),
        flex: 1,
        backgroundColor: colors.np_text + '33',
        marginTop: ms(-2),
        marginLeft: ms(-1),
    },

    content: {
        flex: 1,
        paddingBottom: ms(30),
    },

    title: {
        fontSize: ms(15),
        fontWeight: '600',
        color: colors.np_text,
    },

    description: {
        fontSize: ms(12),
        lineHeight: ms(18),
        color: colors.np_text + '80',
    },
});
