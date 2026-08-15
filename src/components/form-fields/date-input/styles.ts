/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, isTab, ms } from '@theme';

export const DateInputFormstyles = StyleSheet.create({
    np_date_input_form: {
        marginBottom: ms(15),
    },
    np_form_label: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: isTab ? ms(15) : ms(13),
        marginBottom: ms(5),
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
        paddingLeft: ms(10),
        gap: ms(10),
    },
    np_date_content: {
        paddingRight: ms(10),
        flex: 1,
        height: '100%',
        justifyContent: 'center',
    },
    np_text: {
        fontSize: isTab ? ms(14) : ms(14),
        fontFamily: fonts.Font_500,
    },
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
});
