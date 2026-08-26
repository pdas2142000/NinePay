/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, isTab, ms } from '@theme';

export const DropdownFormStyles = StyleSheet.create({
    np_dropdown_form: {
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
    np_dropdown_content: {
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingLeft: ms(10),
        paddingRight: ms(5),
        flex: 1,
    },
    np_text_box: {
        // backgroundColor: 'red',
        height: '100%',
        flex: 1,
        justifyContent: 'center',
        flexShrink: 1,
    },
    np_text: {
        paddingRight: ms(10),
        fontSize: isTab ? ms(14) : ms(14),
        fontFamily: fonts.Font_500,
        letterSpacing: ms(0.5),
        color: colors.np_text,
    },
    np_error: {
        color: colors.np_error,
        fontSize: isTab ? ms(12) : ms(12),
        paddingTop: ms(4),
        fontFamily: fonts.Font_500,
    },
    np_list_box: {
        padding: ms(16),
        gap: ms(16),
    },
    np_list_item_box: {
        gap: ms(10),
    },
});
