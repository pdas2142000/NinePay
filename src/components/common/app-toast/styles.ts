/** React Imports */
import { Dimensions, StyleSheet } from 'react-native';

/** Local Imports */
const { width } = Dimensions.get('window');

/** Styles   */
import { colors, fonts, ms } from '../../../theme';

/** Main Export */
export const AppToastStyles = StyleSheet.create({
    np_toast_container: {
        position: 'absolute',
        top: ms(25),
        width: '100%',
        alignItems: 'center',
        zIndex: 9999,
    },
    np_toast_content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        flexShrink: 1,
    },
    np_toast_box: {
        width: width * 0.9,
        paddingVertical: ms(10),
        paddingHorizontal: ms(18),
        borderRadius: ms(100),
        // backgroundColor: colors.np_black,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    np_text: {
        color: colors.np_white,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
        marginTop: ms(-2),
        flexShrink: 1,
    },
    np_toast_close: {
        width: ms(20),
        height: ms(20),
        alignItems: 'center',
        justifyContent: 'center',
    },
});
