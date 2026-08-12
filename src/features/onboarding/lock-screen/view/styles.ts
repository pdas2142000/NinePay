/** React Imports */
import { StyleSheet } from 'react-native';

/** Theme */
import { colors, fonts, ms, spacing } from '@theme';

export const LockScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    np_content: {
        flex: 1,
        padding: spacing.md,
    },
    np_content_container: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(10),
    },
    np_text_container: {
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: ms(8),
    },
    np_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
        textTransform: 'capitalize',
    },
    np_anim_box: {
        width: ms(80),
        height: ms(80),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        borderRadius: ms(100),
    },
    np_text_box: {
        gap: ms(3),
    },
    np_title: {
        fontSize: ms(23),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
        textTransform: 'capitalize',
        textAlign: 'center',
    },
    np_description: {
        fontSize: ms(14),
        fontFamily: fonts.Font_500,
        color: colors.np_white,
        textTransform: 'capitalize',
        textAlign: 'center',
        lineHeight: ms(20),
    },
    np_unlock_container: {
        width: '100%',
        marginTop: ms(15),
    },
    np_unlock_box: {
        backgroundColor: colors.np_white,
        paddingVertical: ms(10),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(5),
    },
    np_unlock: {
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
        textTransform: 'capitalize',
        textAlign: 'center',
    },
});
