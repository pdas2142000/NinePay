import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const SearchBoxStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: ms(45),
        paddingHorizontal: ms(10),
        overflow: 'hidden',
        borderRadius: ms(100),
        backgroundColor: colors.np_primary + '0D',
        borderColor: colors.np_primary + '1A',
        borderWidth: ms(1),
    },
    input: {
        flex: 1,
        height: '100%',
        marginLeft: ms(5),
        fontFamily: fonts.Font_500,
        color: colors.np_text,
        fontSize: ms(14),
    },
    clearButton: {
        width: ms(20),
        height: ms(20),
        borderRadius: ms(100),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_text + '1A',
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
    },
});
