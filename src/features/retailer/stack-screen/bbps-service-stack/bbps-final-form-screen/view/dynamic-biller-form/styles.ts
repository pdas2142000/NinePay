/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const BbpsDynamicFormStyles = StyleSheet.create({
    np_form: {
        marginTop: ms(18),
        gap: ms(10),
    },
    np_consent_note: {
        marginTop: ms(6),
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '05',
    },
    np_consent_text: {
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
        lineHeight: ms(16),
    },
});
