import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LockIcon from '@svgs/lock.svg';
import { colors, fonts, IconProps, ms } from '@theme';
import { navigate } from '@navigation/navigationService';

const WalletBlockedNotice: React.FC = () => (
    <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => navigate('HelpCenterScreen')}
        accessibilityRole="button"
        accessibilityLabel="Wallet blocked. Contact support for help."
    >
        <View style={styles.icon}>
            <LockIcon {...IconProps(18)} fill={colors.np_error} />
        </View>
        <View style={styles.copy}>
            <Text style={styles.title}>Wallet blocked</Text>
            <Text style={styles.description}>Contact support for help.</Text>
        </View>
        <Text style={styles.action}>Get help</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(10),
        padding: ms(10),
        borderRadius: ms(14),
        backgroundColor: '#FFF1F2',
        borderWidth: 1,
        borderColor: '#FECDD3',
    },
    icon: {
        width: ms(32),
        height: ms(32),
        borderRadius: ms(10),
        backgroundColor: '#FFE4E6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    copy: { flex: 1 },
    title: {
        color: colors.np_error,
        fontFamily: fonts.Font_600,
        fontSize: ms(12),
    },
    description: {
        color: '#9F1239',
        fontFamily: fonts.Font_500,
        fontSize: ms(10),
        marginTop: ms(2),
    },
    action: {
        color: '#9F1239',
        fontFamily: fonts.Font_600,
        fontSize: ms(11),
        textDecorationLine: 'underline',
    },
});

export default WalletBlockedNotice;
