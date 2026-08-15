/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const VideoPlayerContentStyles = StyleSheet.create({
    np_wrapper: {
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
        backgroundColor: colors.np_primary,
    },
    np_media_label: {
        color: colors.np_text + '8A',
        fontFamily: fonts.Font_600,
        fontSize: ms(10),
    },
    np_container: {
        width: '100%',
        aspectRatio: 16 / 10,
        backgroundColor: '#080B1A',
        borderRadius: ms(16),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.np_primary + '17',
    },
    np_video: {
        width: '100%',
        height: '100%',
    },
    np_loader_box: {
        ...StyleSheet.absoluteFill,
        justifyContent: 'center',
        alignItems: 'center',
        gap: ms(10),
        backgroundColor: '#080B1A',
    },
    np_loader_text: {
        color: colors.np_white + 'B3',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
    },
    np_error_box: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: ms(24),
    },
    np_error_title: {
        color: colors.np_white,
        fontFamily: fonts.Font_600,
        fontSize: ms(13),
    },
    np_error_text: {
        marginTop: ms(5),
        color: colors.np_white + '99',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        lineHeight: ms(14),
        textAlign: 'center',
    },
});
