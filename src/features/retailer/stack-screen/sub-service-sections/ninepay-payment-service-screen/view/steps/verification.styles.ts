import { StyleSheet } from 'react-native';
import { colors, fonts, ms } from '@theme';

export const VerificationStyles = StyleSheet.create({
    card: {
        padding: ms(20), borderRadius: ms(20),
        backgroundColor: colors.np_white,
        borderWidth: 1, borderColor: colors.np_primary + '12',
        boxShadow: '0px 4px 16px rgba(7, 13, 91, 0.05)',
    },
    hero: { alignItems: 'center', marginBottom: ms(26), gap: ms(10) },
    iconHalo: {
        width: ms(100), height: ms(100), borderRadius: ms(50),
        backgroundColor: colors.np_primary + '05',
        alignItems: 'center', justifyContent: 'center', marginBottom: ms(6),
    },
    iconCircle: {
        width: ms(76), height: ms(76), borderRadius: ms(38),
        backgroundColor: colors.np_primary + '0D',
        alignItems: 'center', justifyContent: 'center',
    },
    shieldBadge: {
        position: 'absolute', bottom: ms(6), right: ms(6),
        width: ms(30), height: ms(30), borderRadius: ms(15),
        backgroundColor: colors.np_primary,
        borderWidth: 3, borderColor: colors.np_white,
        alignItems: 'center', justifyContent: 'center',
    },
    title: { fontFamily: fonts.Font_700, fontSize: ms(21), color: colors.np_text, textAlign: 'center' },
    description: { fontFamily: fonts.Font_500, fontSize: ms(12), lineHeight: ms(19), color: colors.np_text + '99', textAlign: 'center' },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: ms(10), gap: ms(8) },
    label: { fontFamily: fonts.Font_600, fontSize: ms(12), color: colors.np_text },
    counter: { fontFamily: fonts.Font_500, fontSize: ms(10), color: colors.np_text + '80' },
    input: {
        borderWidth: 1.5, borderColor: colors.np_primary + '20',
        borderRadius: ms(12), paddingHorizontal: ms(8), paddingVertical: ms(15),
        textAlign: 'center', fontSize: ms(23), letterSpacing: ms(4),
        fontFamily: fonts.Font_600, color: colors.np_primary,
        backgroundColor: colors.np_primary + '04',
    },
    inputFocused: { borderColor: colors.np_primary, backgroundColor: colors.np_white },
    inputHint: { marginTop: ms(8), fontFamily: fonts.Font_500, fontSize: ms(10), color: colors.np_text + '80' },
    securityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: ms(6), marginTop: ms(16) },
    securityText: { flexShrink: 1, fontFamily: fonts.Font_500, fontSize: ms(10), color: colors.np_text + '99' },
});
