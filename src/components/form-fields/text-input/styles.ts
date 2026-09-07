/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, isTab, ms } from '@theme';

export const InputFormStyles = StyleSheet.create({
    np_input_wrap: {
        marginBottom: ms(15),
    },
    np_form_label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: isTab ? ms(15) : ms(13),
        marginBottom: ms(5),
    },
    np_required_star: {
        color: colors.np_error,
        fontWeight: '600',
    },
    np_wrapper: {
        height: isTab ? ms(44) : ms(45),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        overflow: 'hidden',
    },
    np_icon_box: {
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: ms(10),
    },
    np_image_box: {
        width: ms(35),
        height: '100%',
        justifyContent: 'center',
        paddingLeft: ms(10),
    },
    np_image: {
        width: '85%',
        height: '85%',
        resizeMode: 'contain',
    },
    np_textarea: {
        height: ms(180),
        textAlignVertical: 'top',
        borderRadius: ms(15),
        paddingHorizontal: ms(5),
    },
    np_input_field: {
        paddingRight: ms(10),
        marginLeft: ms(7),
        fontSize: isTab ? ms(14) : ms(14),
        fontFamily: fonts.Font_500,
        flex: 1,
        color: colors.np_text,
    },
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
    np_verify_btn: {
        marginRight: ms(10),
        padding: ms(2),
    },
    np_verify_btn_text: {
        color: colors.np_text + '80',
        fontSize: ms(13),
        fontFamily: fonts.Font_700,
    },
});
