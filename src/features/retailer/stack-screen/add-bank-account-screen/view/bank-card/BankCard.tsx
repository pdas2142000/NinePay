/** React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/** Icons */
import BankIcon from '@svgs/dmt.svg';
import VerifyCheckIcon from '@svgs/verify-check.svg';
import AngleRightIcon from '@svgs/angle-right.svg';
import TrashIcon from '@svgs/trash.svg';

/** Local Imports */
import { formatDate, formatText } from '@utils';
import { BankAccountItem } from '../../model/addBankAccount.model';

/** Components */
import { BankInfoBox } from '../bank-info-card/bankInfoCard';
import ToggleSwitch from '@comp/toggle-switch';

/** Styles */
import { colors, IconProps } from '@theme';
import { AddBankAccountScreenStyles as styles } from '../styles';

/** Types */
interface BankCardProps {
    bank: BankAccountItem;
    isExpanded: boolean;
    isPrimarySelected: boolean;
    onToggleDetails: () => void;
    onTogglePrimary: (value: boolean) => void;
    onRemovePress: () => void;
}

/** Main Export */
const BankCard: React.FC<BankCardProps> = ({
    bank,
    isExpanded,
    isPrimarySelected,
    onToggleDetails,
    onTogglePrimary,
    onRemovePress,
}) => {

    return (
        <View style={styles.np_bank_card}>
            {!bank.isPrimary && (
                <View style={styles.np_primary_badge}>
                    <VerifyCheckIcon
                        {...IconProps(11)}
                        fill={colors.np_white}
                    />
                    <Text style={styles.np_primary_badge_text}>Primary</Text>
                </View>
            )}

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

                <View style={styles.np_bank_header_actions}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_expand_button}
                        onPress={onToggleDetails}
                        accessibilityRole="button"
                        accessibilityLabel={
                            isExpanded
                                ? 'Collapse bank details'
                                : 'Expand bank details'
                        }
                    >
                        <View
                            style={{
                                transform: [
                                    { rotate: isExpanded ? '-90deg' : '90deg' },
                                ],
                            }}
                        >
                            <AngleRightIcon
                                {...IconProps(14)}
                                fill={colors.np_primary}
                            />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={styles.np_remove_button}
                        onPress={onRemovePress}
                        accessibilityRole="button"
                        accessibilityLabel={`Remove ${bank.bankName} bank account`}
                    >
                        <TrashIcon
                            {...IconProps(13)}
                            fill={colors.np_error}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {isExpanded && (
                <>
                    <View style={styles.np_primary_toggle_row}>
                        <Text style={styles.np_primary_toggle_text}>
                            Set as Primary
                        </Text>
                        <ToggleSwitch
                            isActive={isPrimarySelected}
                            onToggle={onTogglePrimary}
                            nagativeText="No"
                            positiveText="Yes"
                            toggleColor={colors.np_primary}
                        />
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
                                <Text style={styles.np_info_label}>
                                    Branch Address
                                </Text>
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
                                Added on{' '}
                                {formatDate(
                                    bank.createdAt,
                                    'DD MMM YYYY, hh:mm A',
                                )}
                            </Text>
                        </View>
                    )}
                </>
            )}
        </View>
    );
};

export default BankCard;