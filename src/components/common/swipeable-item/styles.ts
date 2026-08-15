/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const SwipeableItemStyles = StyleSheet.create({
    actionContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButton: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_error,
        borderRadius: ms(15),
        overflow: 'hidden',
    },
    deleteText: {
        color: colors.np_white,
        fontFamily: fonts.Font_500,
        fontSize: ms(15),
        marginTop: 4,
    },
});
