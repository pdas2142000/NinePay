import { StyleSheet } from 'react-native';
import { colors, fonts, isTab, ms } from '../../../../theme';

export const InputFormStyles = StyleSheet.create({
    np_input_wrap: {
        marginBottom: ms(10),
    },
    np_form_label: {
        color: colors.np_black,
        fontFamily: fonts.Font_600,
        fontSize: isTab ? ms(15) : ms(13),
        marginBottom: ms(5),
    },
    np_wrapper: {
        height: isTab ? ms(44) : ms(45),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: ms(1),
        backgroundColor: colors.np_gray + '0D',
        borderColor: colors.np_gray + '47',
        overflow: 'hidden',
    },
    np_icon_box: {
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: ms(10),
        paddingRight: ms(5),
    },
    np_textarea: {
        height: ms(100),
        textAlignVertical: 'top',
    },
    np_input_field: {
        paddingRight: ms(10),
        fontSize: isTab ? ms(14) : ms(14),
        fontFamily: fonts.Font_500,
        letterSpacing: ms(0.5),
        flex: 1,
    },
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
});
