/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const NetworkQualityModalStyles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(18),
        paddingTop: ms(18),
        paddingBottom: ms(16),
    },
    icon: {
        width: ms(54),
        height: ms(54),
        alignSelf: 'center',
        borderRadius: ms(18),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_orange + '12',
        borderWidth: 1,
        borderColor: colors.np_orange + '26',
    },
    title: {
        marginTop: ms(14),
        color: colors.np_text,
        fontFamily: fonts.Font_700,
        fontSize: ms(17),
        textAlign: 'center',
    },
    description: {
        marginTop: ms(8),
        color: colors.np_text + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(12),
        lineHeight: ms(18),
        textAlign: 'center',
    },
    connectionCard: {
        marginTop: ms(16),
        paddingHorizontal: ms(13),
        paddingVertical: ms(11),
        borderRadius: ms(14),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.np_primary + '06',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    connectionLabel: {
        color: colors.np_text + '80',
        fontFamily: fonts.Font_500,
        fontSize: ms(11),
    },
    connectionValue: {
        color: colors.np_orange,
        fontFamily: fonts.Font_700,
        fontSize: ms(11),
    },
    hint: {
        marginTop: ms(12),
        marginBottom: ms(16),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(10.5),
        lineHeight: ms(16),
        textAlign: 'center',
    },
});
