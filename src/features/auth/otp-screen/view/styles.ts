import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const OtpScreenStyles = StyleSheet.create({
    np_container: {
        padding: ms(16),
    },
    np_loader_box: {
        position: 'relative',
        width: '100%',
        alignItems: 'center',
        paddingHorizontal: ms(12),
        paddingTop: ms(4),
        paddingBottom: ms(14),
        overflow: 'hidden',
        borderRadius: ms(20),
    },
    np_corner_accent_top: {
        position: 'absolute',
        top: ms(-22),
        right: ms(-18),
        width: ms(72),
        height: ms(72),
        borderRadius: ms(36),
        backgroundColor: colors.np_primary + '08',
    },
    np_corner_accent_bottom: {
        position: 'absolute',
        bottom: ms(-26),
        left: ms(-20),
        width: ms(66),
        height: ms(66),
        borderRadius: ms(33),
        backgroundColor: colors.np_orange + '0D',
    },
    np_anim_stage: {
        width: ms(154),
        height: ms(148),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_anim_box: {
        width: ms(140),
        height: ms(140),
        zIndex: 1,
        overflow: 'hidden',
    },
    np_loader_title: {
        marginTop: ms(-2),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
        textAlign: 'center',
    },
    np_loader_text: {
        marginTop: ms(6),
        maxWidth: ms(250),
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11.5),
        lineHeight: ms(17),
        textAlign: 'center',
    },
    np_text: {
        textAlign: 'center',
        fontFamily: fonts.Font_500,
        color: colors.np_text + '80',
        fontSize: ms(14),
        lineHeight: ms(20),
        marginBottom: ms(20),
    },
    np_resend_box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(5),
        marginTop: ms(10),
    },
    np_resend_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_500,
        fontSize: ms(14),
    },
    np_resend_text_link: {
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(14),
    },
});
