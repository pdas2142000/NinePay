/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Icons */
import BankIcon from '@svgs/dmt.svg';

/** Local Imports */
import { AddBankAccountScreenStyles as styles } from '../styles';

/** Components */
import Button from '@comp/button';

/** Styles */
import { colors, IconProps, ms } from '@theme';

/** Types */
interface AddBankHeaderCardProps {
    onPress: () => void;
}

/** Main Export */
const AddBankHeaderCard: React.FC<AddBankHeaderCardProps> = ({ onPress }) => {

    return (
        <View style={styles.np_add_bank_card}>
            <View style={styles.np_add_bank_header}>
                <View style={styles.np_add_bank_icon_box}>
                    <BankIcon
                        {...IconProps(22)}
                        fill={colors.np_primary}
                    />
                </View>
                <View style={styles.np_add_bank_title_box}>
                    <Text style={styles.np_add_bank_title}>
                        Add New Bank Account
                    </Text>
                    <Text style={styles.np_add_bank_subtext}>
                        Link a bank account for instant payouts and settlements.
                    </Text>
                </View>
            </View>
            <Button
                title="+ Add Bank Account"
                onPress={onPress}
                topMargin={ms(4)}
                height={ms(42)}
            />
        </View>
    );
};

export default AddBankHeaderCard;