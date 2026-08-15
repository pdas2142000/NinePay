/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const VoiceRecordContentStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        padding: ms(14),
        backgroundColor: colors.np_white,
        gap: ms(14),
    },
    np_status_row: {
        minHeight: ms(26),
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(7),
    },
    np_status_dot: {
        width: ms(7),
        height: ms(7),
        borderRadius: ms(4),
        backgroundColor: colors.np_primary,
    },
    np_status_dot_recording: {
        backgroundColor: colors.np_error,
    },
    np_status_dot_success: {
        backgroundColor: colors.np_green,
    },
    np_status_text: {
        flex: 1,
        color: colors.np_primary,
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
    },
    np_status_text_recording: {
        color: colors.np_error,
    },
    np_status_text_success: {
        color: colors.np_green,
    },
    np_timer_badge: {
        paddingHorizontal: ms(9),
        paddingVertical: ms(4),
        borderRadius: ms(20),
        backgroundColor: colors.np_error + '0D',
        borderWidth: 1,
        borderColor: colors.np_error + '17',
    },
    np_timer_text: {
        color: colors.np_error,
        fontFamily: fonts.Font_700,
        fontSize: ms(10),
    },
    visualizerContainer: {
        width: '100%',
        minHeight: ms(92),
        paddingHorizontal: ms(18),
        borderRadius: ms(14),
        backgroundColor: colors.np_primary + '06',
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_animation_box: {
        width: '100%',
        height: ms(76),
    },
    visualizerText: {
        color: colors.np_text + 'B3',
        fontSize: ms(11),
        lineHeight: ms(16),
        fontFamily: fonts.Font_500,
        textAlign: 'center',
    },
    visualizerTextSuccess: {
        color: colors.np_green,
    },
    np_record_Button_container: {
        minHeight: ms(58),
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
        padding: ms(8),
        borderRadius: ms(14),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '0D',
    },
    recordButton: {
        height: ms(48),
        width: ms(48),
        borderRadius: ms(15),
        backgroundColor: colors.np_primary + '08',
        borderWidth: 1,
        borderColor: colors.np_primary + '17',
        justifyContent: 'center',
        alignItems: 'center',
    },
    recordButtonActive: {
        backgroundColor: colors.np_error + '0A',
        borderColor: colors.np_error + '29',
    },
    np_action_copy: {
        flex: 1,
    },
    np_record_Button_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },
    np_record_hint: {
        marginTop: ms(3),
        color: colors.np_text + '73',
        fontFamily: fonts.Font_500,
        fontSize: ms(9),
    },
});
