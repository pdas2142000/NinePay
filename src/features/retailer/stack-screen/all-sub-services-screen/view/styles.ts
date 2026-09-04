/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { ms } from '@theme';

export const AllSubServicesScreenStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(8),
        paddingTop: ms(20),
        paddingBottom: ms(28),
    },
    np_header_image: {
        width: ms(72),
        height: ms(28),
    },
    np_sections: {
        gap: ms(10),
    },
    np_section: {
        gap: ms(12),
    },
    np_section_header: {
        paddingHorizontal: ms(8),
    },
    np_empty_state: {
        minHeight: ms(240),
    },
});
