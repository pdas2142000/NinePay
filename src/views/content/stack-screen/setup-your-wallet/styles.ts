import { StyleSheet } from 'react-native';
import { colors, fonts, ms, spacing } from '../../../../theme';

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
    np_form_container: {
        marginVertical: ms(20),
    },
    np_form_content: {
        gap: ms(16),
    },
    np_preview_container: {
        padding: ms(12),
        gap: ms(10),
    },
    np_btn_container: {
        marginTop: ms(10),
    },
    np_preview_content: {
        flexDirection: 'row',
        alignItems: 'center',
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
    },
});
