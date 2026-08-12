/** React Imports */
import { StyleSheet } from 'react-native';

/** Theme */
import { colors, fonts, ms, spacing } from '@theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.np_background,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
    },
    animationContainer: {
        width: ms(180),
        height: ms(180),
        overflow: 'hidden',
        marginBottom: spacing.xl,
    },
    title: {
        color: colors.np_text,
        fontSize: 24,
        textAlign: 'center',
        fontFamily: fonts.Font_700,
        marginBottom: spacing.md,
    },
    description: {
        color: colors.np_gray,
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
        fontFamily: fonts.Font_400,
    },
    requirementContainer: {
        width: '100%',
        marginTop: spacing.xl,
        padding: spacing.lg,
        borderRadius: 12,
        alignItems: 'center',
        backgroundColor: colors.np_background_secondary,
    },
    requirementLabel: {
        color: colors.np_gray,
        fontSize: 14,
        fontFamily: fonts.Font_400,
        marginBottom: spacing.xs,
    },
    requirementValue: {
        color: colors.np_primary,
        fontSize: 18,
        fontFamily: fonts.Font_700,
    },
});
