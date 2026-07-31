/** Styles */
import { StyleSheet } from 'react-native';
import { colors, fonts, haddingFonts, ms } from '../../../theme';

/** Main Export */
export const TermsAndConditionsStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_white,
        padding: ms(16),
    },
    title: {
        fontSize: ms(18),
        fontFamily: haddingFonts.Font_500,
        color: colors.np_primary,
        marginBottom: 12,
    },
    text: {
        fontSize: ms(14),
        lineHeight: ms(22),
        color: colors.np_text,
        fontFamily: fonts.Font_500,
    },
    np_info_footer_box: {
        backgroundColor: colors.np_primary + '0D',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '1A',
        paddingHorizontal: ms(12),
        paddingVertical: ms(7),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        marginBottom: ms(-5),
    },
    np_info_text_box: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1,
    },
    np_info_footer_text: {
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
        color: colors.np_primary,
        lineHeight: ms(15),
    },
    np_link_text: {
        fontFamily: fonts.Font_700,
        color: colors.np_orange,
    },
    np_info_box: {
        marginTop: ms(20),
    },
    np_webview_box: {
        width: '100%',
        height: ms(400),
        borderRadius: ms(12),
        overflow: 'hidden',
    },
    np_webview: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.np_white,
    },
    np_loader: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loader: {
        position: 'absolute',
        top: '50%',
        left: '50%',
    },
});
