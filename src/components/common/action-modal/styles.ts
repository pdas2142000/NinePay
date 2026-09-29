/**React Imports */
import { StyleSheet } from 'react-native';
import { Dimensions } from 'react-native';

/**Styles */
import { colors, headingFonts, ms } from '@theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ActionModalStyles = StyleSheet.create({
    np_modal_overlay: {
        flex: 1,
        backgroundColor: colors.np_black + '80',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    np_is_modal_center: {
        justifyContent: 'center',
        paddingHorizontal: ms(14),
    },
    np_is_modal_center_content: {
        borderRadius: ms(12),
    },
    np_modal_content: {
        width: '100%',
        maxHeight: SCREEN_HEIGHT * 0.9,
        backgroundColor: colors.np_white,
        overflow: 'hidden',
        borderTopLeftRadius: ms(12),
        borderTopRightRadius: ms(12),
    },
    np_modal_header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(16),
        paddingVertical: ms(7),
        backgroundColor: colors.np_white,
        elevation: 3,
        shadowColor: colors.np_black + '4D',
        zIndex: 9999,
        flexShrink: 1,
    },
    np_modal_header_text: {
        fontSize: ms(15),
        fontFamily: headingFonts.Font_600,
        color: colors.np_text,
        paddingVertical: ms(5),
        textTransform: 'capitalize',
        flexShrink: 1,
    },
    np_modal_header_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        flexShrink: 0,
    },
    np_modal_header_clear: {
        height: ms(25),
        paddingHorizontal: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: ms(4),
        backgroundColor: colors.np_error + '0D',
        borderRadius: ms(8),
        borderWidth: ms(0.8),
        borderColor: colors.np_error + '1A',
    },
    np_modal_header_clear_text: {
        color: colors.np_error,
        fontFamily: headingFonts.Font_500,
        fontSize: ms(11),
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
});
