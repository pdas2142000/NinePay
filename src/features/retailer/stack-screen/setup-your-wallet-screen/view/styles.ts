/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms, spacing } from '@theme';

export const SetupYourWalletStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_scroll_view: {
        flexGrow: 1,
    },
    np_content: {
        flex: 1,
        paddingHorizontal: spacing.md,
        paddingBottom: ms(28),
    },
    np_info_header: {
        marginTop: ms(16),
    },
    np_page_info_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_form_container: {
        marginTop: ms(20),
        gap: ms(16),
    },
    np_note_container: {
        padding: ms(12),
        gap: ms(10),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '05',
    },
    np_info_container: {
        flexDirection: 'row',
        gap: ms(8),
    },
    np_toggle_container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        padding: ms(12),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_loading_address: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_toggle_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        flexShrink: 1,
        lineHeight: ms(17),
    },
    np_input_title: {
        marginBottom: ms(10),
        color: colors.np_orange,
    },
    np_input_container: {
        gap: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        padding: ms(12),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_form_content: {
        gap: ms(12),
    },
    np_preview_container: {
        padding: ms(16),
        gap: ms(16),
    },
    np_verify_bank_container: {
        padding: ms(16),
        gap: ms(12),
    },
    np_btn_container: {
        marginTop: ms(10),
    },
    np_section_heading: {
        marginTop: ms(2),
    },
    np_document_heading: {
        marginBottom: ms(2),
    },
    np_preview_content: {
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
    np_preview_title: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        textAlign: 'left',
    },
    np_preview_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        textAlign: 'right',
        flexShrink: 1,
    },
    np_sticky_button_container: {
        paddingHorizontal: ms(16),
        paddingBottom: ms(16),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
});