import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../../theme';

export const WalletFundsStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        paddingHorizontal: ms(16),
    },

    // quick
    np_amountContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: ms(16),
    },
    np_amountCard: {
        width: '30%',
        height: ms(65),
        borderRadius: ms(14),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '26',
        backgroundColor: colors.np_white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_amountCardActive: {
        borderColor: colors.np_primary, // only border changes
        borderWidth: ms(1),
    },
    np_iconWrapper: {
        width: ms(25),
        height: ms(25),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '1A',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: ms(3),
    },
    np_amountText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_customCard: {
        width: '31.5%',
    },
    np_customText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_formContainer: {
        // marginTop: ms(25),
    },
    np_dropdown_box: {
        marginTop: -20,
    },
    np_bottom_space: {
        gap: ms(10),
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_bottom_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_bottom_text: {
        fontSize: ms(13),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
});
