import { Dimensions, StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../theme';
const { width } = Dimensions.get('window');

export const AppToastStyles = StyleSheet.create({
    np_toast_container: {
        position: 'absolute',
        top: ms(40),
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
        borderRadius: ms(10),
        backgroundColor: colors.np_text,
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_text: {
        color: colors.np_white,
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
    },
    np_toast_close: {
        width: ms(20),
        height: ms(20),
        alignItems: 'center',
        justifyContent: 'center',
    },
});
