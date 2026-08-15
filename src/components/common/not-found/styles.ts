/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NotFoundStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: colors.np_background,
    },
    np_anim_box: {
        width: ms(130),
        height: ms(130),
        overflow: 'hidden',
    },
    np_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_text + '80',
        textAlign: 'center',
        lineHeight: ms(20),
        // marginTop: ms(-5),
    },
});
