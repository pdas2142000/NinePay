import { Dimensions, StyleSheet } from 'react-native';
import { ms } from '../../../../../theme';

export const DocumentScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        marginTop: ms(15),
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    pdf: {
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});
