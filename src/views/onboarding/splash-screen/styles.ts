import { StyleSheet } from 'react-native';
import { colors, fonts, isTab, ms } from '../../../theme';

export const splashScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_text: {
        color: 'black',
        fontFamily: fonts.Font_500,
        fontSize: isTab ? ms(20) : ms(18),
    },
});
