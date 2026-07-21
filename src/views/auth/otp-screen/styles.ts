import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const OtpScreenStyles = StyleSheet.create({
    np_container: {
        padding: ms(16),
    },
    np_loader_text: {
        color: colors.np_primary,
        marginBottom: ms(0),
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
        textTransform: 'capitalize',
    },
    np_loader_box: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: ms(10),
        gap: ms(10),
    },
    np_anim_box: {
        width: ms(180),
        height: ms(180),
        overflow: 'hidden',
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
