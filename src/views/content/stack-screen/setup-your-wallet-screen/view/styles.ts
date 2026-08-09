import { StyleSheet } from 'react-native';
import { colors, fonts, ms, spacing } from '../../../../../theme';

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
    },
    np_info_header: {
        marginTop: ms(15),
    },
    np_page_info_text: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_form_container: {
        marginVertical: ms(20),
    },
    np_note_container: {
        marginBottom: ms(20),
        gap: ms(10),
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
        borderColor: colors.np_text + '26',
        borderRadius: ms(12),
        padding: ms(10),
        marginBottom: ms(16),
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
        borderWidth: ms(1),
        borderColor: colors.np_text + '26',
        borderRadius: ms(12),
        padding: ms(10),
        marginTop: ms(10),
    },
    np_form_content: {
        gap: ms(16),
    },
    np_preview_container: {
        padding: ms(16),
        gap: ms(10),
    },
    np_verify_bank_container: {
        padding: ms(16),
    },
    np_btn_container: {
        marginTop: ms(10),
    },
    np_preview_content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    np_preview_title: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
        textAlign: 'left',
    },
    np_preview_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
        textAlign: 'right',
        flexShrink: 1,
    },
});
