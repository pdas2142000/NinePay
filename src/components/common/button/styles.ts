import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const ButtonStyles = StyleSheet.create({
    np_button_wrapper: {
        width: '100%',
        height: ms(45),
        borderRadius: ms(100),
        overflow: 'hidden',
        marginTop: ms(20),
    },
    np_button: {
        paddingVertical: ms(12),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(10),
        flex: 1,
    },
    np_text: {
        color: colors.np_white,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
    },
    np_disabled: {
        opacity: 0.6,
    },
});
