import { Dimensions, StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../../../theme';

const { height } = Dimensions.get('window');

export const HomeHeaderSwapperStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        height: height * 0.3,
        position: 'relative',
    },
    np_swapper_box: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: ms(16),
        paddingVertical: ms(16),
    },
    np_swapper_content: {
        // marginTop: ms(5),
    },
    np_swapper_header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_swapper_header_left: {
        flexDirection: 'row',
        alignItems: 'center',
        // gap: ms(5),
    },
    np_swapper_header_text: {
        color: colors.np_white,
        fontSize: ms(35),
        fontFamily: fonts.Font_600,
        marginTop: ms(-2),
    },
    np_swapper_header_icon_box: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
    },
    np_btn_box: {
        width: ms(30),
        height: ms(30),
        borderRadius: ms(10),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_white + '26',
        borderWidth: ms(0.8),
        borderColor: colors.np_white + '80',
    },
});
