/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const HomeWalletQuickActionsStyles = StyleSheet.create({
    container: {
        marginHorizontal: ms(16),
        marginBottom: ms(10),
        paddingVertical: ms(12),
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: ms(5),
        paddingHorizontal: ms(2),
    },
    actionItem: {
        width: ms(64),
        alignItems: 'center',
        marginBottom: ms(5),
    },
    iconBox: {
        position: 'relative',
        width: ms(54),
        height: ms(54),
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ms(16),
        borderWidth: 1,
        borderColor: colors.np_white + '2E',
        shadowColor: colors.np_primary_dark,
        shadowOffset: { width: 0, height: ms(4) },
        shadowOpacity: 0.12,
        shadowRadius: ms(4),
        elevation: 2,
    },
    iconGlow: {
        position: 'absolute',
        width: ms(42),
        height: ms(42),
        top: ms(-20),
        right: ms(-14),
        borderRadius: ms(21),
        backgroundColor: colors.np_white + '12',
    },
    iconDot: {
        position: 'absolute',
        width: ms(5),
        height: ms(5),
        bottom: ms(9),
        left: ms(10),
        borderRadius: ms(3),
        backgroundColor: colors.np_white + '99',
    },
    actionTitle: {
        minHeight: ms(30),
        width: '100%',
        marginTop: ms(7),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(10.5),
        lineHeight: ms(13),
        textAlign: 'center',
    },
});
