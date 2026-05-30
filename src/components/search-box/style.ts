import { StyleSheet } from 'react-native';
import { colors, fonts, isTab, ms } from '../../theme';

export const SearchBoxStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        height: isTab ? ms(44) : ms(45),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: ms(0.8),
        backgroundColor: colors.np_background_secondary + '66',
        borderColor: colors.np_border,
        overflow: 'hidden',
    },
    np_left_icon: {
        paddingLeft: ms(10),
        paddingRight: ms(5),
    },
    np_input: {
        flex: 1,
        paddingHorizontal: ms(10),
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
        backgroundColor: 'red',
    },
    np_clear_button: {
        width: ms(25),
        height: ms(25),
        borderRadius: ms(100),
        borderColor: colors.np_text + '0D',
        borderWidth: ms(1),
        backgroundColor: colors.np_text + '0D',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
