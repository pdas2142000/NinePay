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
        width: ms(60),
        height: ms(60),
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
        width: ms(44),
        height: ms(44),
        top: ms(-22),
        right: ms(-16),
        borderRadius: ms(22),
        backgroundColor: colors.np_white + '1A',
    },
    iconShine: {
        position: 'absolute',
        width: ms(12),
        height: ms(90),
        top: ms(-15),
        left: ms(12),
        backgroundColor: colors.np_white + '0D',
        transform: [{ rotate: '25deg' }],
    },
    actionTitle: {
        minHeight: ms(30),
        width: '100%',
        marginTop: ms(7),
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        lineHeight: ms(13),
        textAlign: 'center',
    },

    
});
