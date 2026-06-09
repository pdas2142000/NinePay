import { Dimensions, StyleSheet } from 'react-native';
import { colors, ms } from '../../../theme';
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const VideoPlayerContentStyles = StyleSheet.create({
    np_container: {
        width: '100%',
        height: SCREEN_HEIGHT * 0.6,
        backgroundColor: colors.np_black,
        borderRadius: ms(12),
        overflow: 'hidden',
    },
    np_video: {
        width: '100%',
        height: '100%',
    },
    np_loader_box: {
        height: SCREEN_HEIGHT * 0.6,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_black,
        borderRadius: ms(12),
    },
});
