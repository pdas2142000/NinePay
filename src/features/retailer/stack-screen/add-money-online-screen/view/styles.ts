/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const AddMoneyOnlineStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(28),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_form_content_box: {
        flexGrow: 1,
    },
    np_button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_button_text: {
        color: colors.np_white,
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
    },
    np_button_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(2),
    },

    np_gateway_logo: {
        width: ms(28),
        height: ms(28),
    },
    np_gitway_change_text: {
        fontSize: ms(12),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_payment_notice: {
        marginTop: ms(12),
    },
    np_methord_box: {
        padding: ms(16),
        gap: ms(12),
    },
});
