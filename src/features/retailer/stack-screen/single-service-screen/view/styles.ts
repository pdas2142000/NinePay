/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const SingleServiceScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        padding: ms(16),
        backgroundColor: colors.np_background,
    },
    np_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
});
