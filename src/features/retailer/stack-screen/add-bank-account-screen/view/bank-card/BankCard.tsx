/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import { BankAccountItem } from '../../model/addBankAccount.model';
import { AddBankAccountScreenStyles as styles } from '../styles';
import { formatDate, formatText } from '@utils';

/** Icons */
import BankIcon from '@svgs/dmt.svg';
import VerifyCheckIcon from '@svgs/verify-check.svg';

/** Styles */
import { colors, IconProps } from '@theme';

interface BankCardProps {
    bank: BankAccountItem;
}

const BankCard: React.FC<BankCardProps> = ({ bank }) => {
    return (
        <View style={styles.np_bank_card}>
            {/* Top Identity Row */}
            <View style={styles.np_bank_card_top}>
                <View style={styles.np_bank_identity_box}>
                    <View style={styles.np_bank_logo_box}>
                        <BankIcon
                            {...IconProps(20)}
                            fill={colors.np_primary}
                        />
                    </View>
                    <View style={styles.np_bank_title_wrapper}>
                        <Text
                            style={styles.np_bank_name}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {bank.bankName || 'Bank Account'}
                        </Text>
                        <Text
                            style={styles.np_holder_name}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {bank.accountHolderName || 'Account Holder'}
                        </Text>
                    </View>
                </View>

                <View style={styles.np_verified_badge}>
                    <VerifyCheckIcon
                        {...IconProps(11)}
                        fill={colors.np_green}
                    />
                    <Text style={styles.np_verified_text}>Active</Text>
                </View>
            </View>

            {/* Account & IFSC Row */}
            <View style={styles.np_bank_grid}>
                <BankInfoBox
                    label="Account Number"
                    value={bank.accountNumber || 'N/A'}
                />
                <BankInfoBox
                    label="IFSC Code"
                    value={bank.ifscCode?.toUpperCase() || 'N/A'}
                />
            </View>

            {/* Branch & City Row */}
            <View style={styles.np_bank_grid}>
                <BankInfoBox
                    label="Branch Name"
                    value={formatText(bank.branchName) || 'N/A'}
                />
                <BankInfoBox
                    label="Branch City"
                    value={formatText(bank.branchCity) || 'N/A'}
                />
            </View>

            {/* Branch Address */}
            {Boolean(bank.branchAddress) && (
                <View style={styles.np_branch_address_container}>
                    <View style={styles.np_info_label_row}>
                        <View style={styles.np_info_label_dot} />
                        <Text style={styles.np_info_label}>Branch Address</Text>
                    </View>
                    <Text style={styles.np_branch_address_text}>
                        {bank.branchAddress}
                    </Text>
                </View>
            )}

            {/* Footer Date */}
            {Boolean(bank.createdAt) && (
                <View style={styles.np_card_footer}>
                    <Text style={styles.np_created_text}>
                        Added on {formatDate(bank.createdAt, 'DD MMM YYYY, hh:mm A')}
                    </Text>
                </View>
            )}
        </View>
    );
};

export default BankCard;

const BankInfoBox: React.FC<{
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
