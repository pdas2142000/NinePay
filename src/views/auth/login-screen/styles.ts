import { StyleSheet } from 'react-native';
import { colors, fonts, ms, spacing } from '../../../theme';

export const LoginScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        paddingHorizontal: spacing.md,
        flex: 1,
    },
    np_image_box: {
        width: ms(150),
        height: ms(100),
        marginTop: ms(45),
        alignSelf: 'center',
    },
    np_image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    np_title: {
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        fontSize: ms(23),
        marginTop: ms(15),
        textAlign: 'center',
    },
    np_form_content: {
        marginTop: ms(25),
    },
    np_row: {
        marginTop: ms(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    np_remember_container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    np_checkbox: {
        width: ms(18),
        height: ms(18),
        borderWidth: 1.5,
        borderColor: colors.np_gray + '47',
        borderRadius: ms(4),
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_checked_box: {
        backgroundColor: colors.np_primary,
        borderColor: colors.np_primary + '8A',
    },
    np_inner_tick: {
        width: ms(8),
        height: ms(8),
        backgroundColor: colors.np_white,
        borderRadius: ms(2),
    },
    np_remember_text: {
        marginLeft: ms(8),
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_black + 'AB',
    },
    np_forgot_text: {
        fontSize: ms(14),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
    },
    np_footer_container: {
        alignItems: 'center',
        marginTop: ms(20),
        flexDirection: 'row',
        justifyContent: 'center',
        gap: ms(5),
    },
    np_text: {
        color: colors.np_gray, // gray
        fontSize: ms(14),
    },
    np_link: {
        color: colors.np_primary,
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        textDecorationLine: 'underline',
        textDecorationColor: colors.np_primary,
    },
});
