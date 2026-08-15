/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, ms } from '@theme';

export const PreviewImageBoxStyles = StyleSheet.create({
    np_preview_image_container: {
        width: '100%',
        height: ms(200),
        overflow: 'hidden',
        backgroundColor: colors.np_white,
        borderRadius: ms(10),
    },
});
