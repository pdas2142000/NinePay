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
});
