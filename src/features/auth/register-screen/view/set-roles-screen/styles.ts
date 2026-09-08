/** React Import */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, headingFonts, ms } from '@theme';

/** Main Export */
export const SetRolesStyles = StyleSheet.create({
    np_container: {
        paddingHorizontal: ms(16),
        paddingTop: ms(16),
        paddingBottom: ms(28),
    },
    np_container_wrapper: {
        flex: 1,
    },
    np_content_header: {
        marginTop: ms(5),
        gap: ms(2),
    },
    np_header_text: {
        color: colors.np_black,
        fontFamily: headingFonts.Font_600,
        fontSize: ms(23),
    },
    np_role_header_text: {
        color: colors.np_primary,
        fontFamily: headingFonts.Font_600,
        fontSize: ms(20),
    },
    np_sub_header_text: {
        color: colors.np_gray,
        fontFamily: fonts.Font_400,
        fontSize: ms(14),
        lineHeight: ms(18),
    },
    np_form_wrapper: {
        marginTop: ms(16),
        padding: ms(12),
        borderWidth: 1,
        borderColor: colors.np_primary + '12',
        borderRadius: ms(16),
        backgroundColor: colors.np_white,
        boxShadow: '0px 4px 12px rgba(7, 13, 91, 0.05)',
    },
    np_image_box: {
        width: '100%',
        height: ms(250),
        marginTop: ms(8),
        alignSelf: 'center',
    },
    np_button_box: {
        marginTop: 'auto',
        paddingTop: ms(16),
    },
    np_text_box: {
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: ms(8),
        paddingBottom: ms(8),
    },
    np_social_heading: {
        marginBottom: ms(14),
    },
    np_social_links: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: ms(10),
    },
    np_social_icon: {
        width: ms(44),
        height: ms(44),
        borderRadius: ms(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.np_primary + '08',
    },
    np_social_icon_pressed: {
        opacity: 0.6,
    },
    np_text: {
        textAlign: 'center',
    },
});
