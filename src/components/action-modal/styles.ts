import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../theme';
import { Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ActionModalStyles = StyleSheet.create({
    np_modal_overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    np_modal_content: {
        width: '100%',
        maxHeight: SCREEN_HEIGHT * 0.85,
        backgroundColor: colors.np_white,
        borderRadius: ms(8),
        overflow: 'hidden',
    },
    np_modal_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(10),
        paddingVertical: ms(7),
        backgroundColor: colors.np_white,
        elevation: 3,
        shadowColor: colors.np_white,
    },
    np_modal_header_text: {
        fontSize: ms(16),
        fontFamily: fonts.Font_700,
        color: colors.np_text,
        paddingVertical: ms(5),
    },
});
