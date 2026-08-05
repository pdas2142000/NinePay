import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const WalletBannerStyles = StyleSheet.create({
    np_header_banner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.np_primary + '08',
        borderWidth: ms(1),
        borderColor: colors.np_primary + '0D',
        borderRadius: ms(15),
        shadowColor: colors.np_black + '80',
        overflow: 'hidden',
        padding: ms(5),
        marginTop: ms(15),
    },
    np_banner_left: {
        flex: 1,
        paddingLeft: ms(5),
    },
    np_title: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_amount: {
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_amount_value: {
        fontSize: ms(25),
        fontFamily: fonts.Font_600,
        color: colors.np_primary,
    },
    np_description: {
        fontSize: ms(13),
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        marginTop: ms(10),
        lineHeight: ms(18),
    },
    np_banner_right: {
        height: ms(125),
        width: ms(125),
    },
    np_available_box: {
        alignSelf: 'flex-start',
        marginTop: ms(15),
        backgroundColor: colors.np_green + '26',
        borderWidth: ms(1),
        borderColor: colors.np_green + '1A',
        paddingHorizontal: ms(10),
        paddingVertical: ms(4),
        borderRadius: ms(100),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_available_text: {
        fontFamily: fonts.Font_600,
        color: colors.np_green,
        fontSize: ms(12),
    },
    np_description_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_balance_view: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(0.8),
        borderColor: colors.np_primary + '0D',
    },
});
