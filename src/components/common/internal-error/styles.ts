/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const InternalErrorStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: ms(16),
        overflow: 'hidden',
        backgroundColor: colors.np_background,
        gap: ms(10),
    },
    np_anim_box: {
        width: ms(180),
        height: ms(180),
        overflow: 'hidden',
    },
    np_text: {
        fontSize: ms(15),
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        textAlign: 'center',
        lineHeight: ms(20),
    },
});
