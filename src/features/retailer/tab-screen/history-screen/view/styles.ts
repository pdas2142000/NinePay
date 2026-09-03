/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { ms } from '@theme';

export const HistoryScreenStyles = StyleSheet.create({
    np_content_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_search_bar: {
        height: ms(43),
        borderRadius: ms(13),
    },
    np_section_heading: {
        marginTop: ms(24),
        marginBottom: ms(12),
    },
    np_content_wrapper: {
        gap: ms(12),
        marginBottom: ms(24),
    },
    np_service_image: {
        width: ms(30),
        height: ms(30),
    },
    np_state_container: {
        minHeight: ms(300),
        alignItems: 'center',
        justifyContent: 'center',
    },
});
