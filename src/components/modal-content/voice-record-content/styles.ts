import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const VoiceRecordContentStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: ms(16),
        backgroundColor: colors.np_white,
        gap: ms(15),
    },

    /* Visualizer Decorative Elements */
    visualizerContainer: {
        width: '100%',
        height: ms(120),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '08',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    visualizerText: {
        color: colors.np_text,
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        textAlign: 'center',
    },
    /* Action Configurations */
    recordButton: {
        height: ms(45),
        width: ms(45),
        borderRadius: ms(100),
        backgroundColor: colors.np_text + '08',
        borderWidth: ms(1),
        borderColor: colors.np_text + '08',
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_record_Button_container: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        gap: ms(5),
    },
    np_record_Button_text: {
        color: colors.np_text,
        fontFamily: fonts.Font_600,
        fontSize: ms(15),
    },
    timerContainer: {
        alignItems: 'center',
        marginTop: 10,
    },

    timerText: {
        fontSize: ms(32),
        fontFamily: fonts.Font_700,
        color: colors.np_error,
    },

    timerSubText: {
        fontSize: ms(13),
        color: colors.np_text,
        marginTop: 6,
    },

    recordButtonActive: {
        borderWidth: 3,
        borderColor: colors.np_error,
    },
});
