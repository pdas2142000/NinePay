/**React Imports */
import { StyleSheet } from 'react-native';

/**Styles */
import { colors, fonts, ms } from '@theme';

export const ActionInfoStyles = StyleSheet.create({
    modalContent: {
        padding: ms(16),
    },

    modalTitle: {
        fontSize: ms(15),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
        textAlign: 'center',
    },

    modalDescription: {
        fontSize: ms(13),
        color: colors.np_text + 'CC',
        fontFamily: fonts.Font_600,
        textAlign: 'center',
        marginTop: ms(10),
        lineHeight: ms(15),
    },

    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: ms(24),
        gap: ms(12),
    },

    cancelButton: {
        flex: 1,
        height: ms(45),
        borderWidth: ms(1),
        borderColor: colors.np_text + '0D',
        backgroundColor: colors.np_text + '0D',
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
    },

    cancelButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_text,
    },

    actionButton: {
        flex: 1,
        height: ms(45),
        borderRadius: ms(100),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.np_primary,
        borderWidth: ms(1),
        borderColor: colors.np_primary,
    },

    np_logout_btn: {
        borderColor: colors.np_error + '0D',
        backgroundColor: colors.np_error + '0D',
    },
    np_logout_btn_text: {
        color: colors.np_error,
    },

    actionButtonText: {
        fontSize: ms(14),
        fontFamily: fonts.Font_600,
        color: colors.np_white,
    },
});
