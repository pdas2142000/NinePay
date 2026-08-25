/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Styles */
import { AddBankAccountScreenStyles as styles } from '../styles';

/** Main Export */
export const BankInfoBox: React.FC<{
    label: string;
    value: string;
}> = ({ label, value }) => {

    return (
        <View style={styles.np_info_box}>
            <View style={styles.np_info_label_row}>
                <View style={styles.np_info_label_dot} />
                <Text style={styles.np_info_label}>{label}</Text>
            </View>
            <Text
                style={styles.np_info_value}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}
            >
                {value}
            </Text>
        </View>
    );
};