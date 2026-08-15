/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const PlayerContentStyles = StyleSheet.create({
    np_player_container: {
        width: '100%',
        gap: ms(10),
    },
    np_media_label_row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(6),
    },
    np_status_dot: {
        width: ms(6),
        height: ms(6),
        borderRadius: ms(3),
        backgroundColor: colors.np_primary + '80',
    },
    np_status_dot_active: {
        backgroundColor: colors.np_green,
    },
    np_media_label: {
        color: colors.np_text + '8A',
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },
    np_player_surface: {
        width: '100%',
        padding: ms(12),
        gap: ms(10),
        borderRadius: ms(16),
        backgroundColor: colors.np_primary + '05',
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
    },
    np_play_container: {
        width: '100%',
        height: ms(88),
        borderRadius: ms(13),
        backgroundColor: colors.np_white,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    np_progress_track: {
        width: '100%',
        height: ms(4),
        borderRadius: ms(2),
        overflow: 'hidden',
        backgroundColor: colors.np_primary + '14',
    },
    np_progress_fill: {
        height: '100%',
        borderRadius: ms(2),
        backgroundColor: colors.np_primary,
    },
    np_controls_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    np_buttons: {
        height: ms(42),
        width: ms(42),
        borderRadius: ms(13),
        backgroundColor: colors.np_white,
        borderWidth: 1,
        borderColor: colors.np_primary + '17',
        justifyContent: 'center',
        alignItems: 'center',
    },
    np_time_container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(5),
        paddingHorizontal: ms(9),
        paddingVertical: ms(5),
        borderRadius: ms(20),
        backgroundColor: colors.np_white,
    },
    np_time: {
        color: colors.np_primary,
        fontSize: ms(10),
        fontFamily: fonts.Font_600,
    },
    np_timeMuted: {
        color: colors.np_text + '73',
        fontSize: ms(10),
        fontFamily: fonts.Font_500,
    },
    np_time_separator: {
        color: colors.np_text + '4D',
        fontSize: ms(10),
    },
});
