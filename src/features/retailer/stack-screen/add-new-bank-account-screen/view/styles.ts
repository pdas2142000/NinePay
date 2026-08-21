/** React Imports */
import { StyleSheet } from 'react-native';

/** Styles */
import { colors, fonts, ms, spacing } from '@theme';

/** Main Export */
export const AddNewBankAccountStyles = StyleSheet.create({
    np_content: {
        paddingHorizontal: spacing.md,
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_form_container: {
        gap: ms(12),
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_review_container: {
        padding: ms(16),
        gap: ms(12),
    },
    np_review_item: {
        minHeight: ms(48),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: ms(12),
        paddingHorizontal: ms(12),
        paddingVertical: ms(9),
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '04',
    },
    np_review_label: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_review_value: {
        flexShrink: 1,
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        textAlign: 'right',
    },
});