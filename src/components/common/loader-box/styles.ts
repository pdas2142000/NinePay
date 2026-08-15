/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const LoaderBoxStyles = StyleSheet.create({
    np_loader_box: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: ms(10),
    },
    np_loader_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
        color: colors.np_primary,
    },
});
