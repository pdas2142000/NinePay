import { StyleSheet } from 'react-native';
import { colors, ms } from '../../../../theme';

export const ProfileScreenStyles = StyleSheet.create({
    np_container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_background,
    },
    np_button_container: {
        paddingHorizontal: ms(16),
        paddingVertical: ms(20),
        width: '100%',
    },
});
