/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const BbpsDynamicFormStyles = StyleSheet.create({
    np_form: {
        marginTop: ms(12),
        paddingHorizontal: ms(14),
        paddingTop: ms(14),
        paddingBottom: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_actions: {
        gap: ms(12),
        marginTop: ms(5),
    },
    np_consent_note: {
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
