import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '../../../theme';

export const PlayerContentStyles = StyleSheet.create({
    np_player_container: {
        flex: 1,
        alignItems: 'center',
        gap: ms(20),
    },
    np_play_container: {
        width: '100%',
        height: ms(120),
        borderRadius: ms(12),
        backgroundColor: colors.np_primary + '08',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_buttons: {
        height: ms(45),
        width: ms(45),
        borderRadius: ms(100),
        backgroundColor: colors.np_text + '08',
        borderWidth: ms(1),
        borderColor: colors.np_text + '08',
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_time_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
    },
    np_time: {
        color: colors.np_text,
        fontSize: ms(13),
        fontFamily: fonts.Font_500,
    },
    np_player_wrapper: {
        gap: ms(10),
        width: '100%',
        alignItems: 'center',
    },
});
