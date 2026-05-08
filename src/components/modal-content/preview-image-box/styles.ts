import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../theme';

export const PreviewImageBoxStyles = StyleSheet.create({
    np_preview_image_container: {
        width: '100%',
        height: ms(180),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        borderRadius: ms(10),
        elevation: ms(3),
        shadowColor: colors.np_black,
    },
});
