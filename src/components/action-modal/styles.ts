import { StyleSheet } from 'react-native';
import { colors, haddingFonts, ms } from '../../theme';
import { Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ActionModalStyles = StyleSheet.create({
    np_modal_overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    np_is_modal_center: {
        justifyContent: 'center',
        paddingHorizontal: ms(16),
    },
    np_is_modal_center_content: {
        borderRadius: ms(8),
    },
    np_modal_content: {
        width: '100%',
        maxHeight: SCREEN_HEIGHT * 0.85,
        backgroundColor: colors.np_white,
        overflow: 'hidden',
        borderTopLeftRadius: ms(8),
        borderTopRightRadius: ms(8),
    },
    np_modal_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(10),
        paddingVertical: ms(7),
        backgroundColor: colors.np_white,
        elevation: 3,
        shadowColor: colors.np_black + '4D',
    },
    np_modal_header_text: {
        fontSize: ms(15),
        fontFamily: haddingFonts.Font_600,
        color: colors.np_text,
        paddingVertical: ms(5),
    },
    np_modal_header_close: {
        width: ms(25),
        height: ms(25),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_text + '1A',
        borderRadius: ms(100),
        borderWidth: ms(0.8),
        borderColor: colors.np_text + '1A',
    },
    np_modal_body: {
        paddingHorizontal: ms(14),
        marginVertical: ms(10),
    },
});
