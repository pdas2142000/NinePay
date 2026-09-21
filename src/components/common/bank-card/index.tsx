/** React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/** Icons */
import BankIcon from '@svgs/dmt.svg';
import TrashIcon from '@svgs/trash.svg';
import AngleRightIcon from '@svgs/angle-right.svg';
import VerifyCheckIcon from '@svgs/verify-check.svg';

/** Local Imports */
import { formatDate, formatText } from '@utils';
import type { BankAccountItem } from '@features/retailer/shared/model/retailerShared.model';

/** Components */
import ToggleSwitch from '@comp/toggle-switch';

/** Styles */
import { colors, IconProps } from '@theme';
import { BankCardStyles as styles } from './styles';

interface BankCardProps {
    bank: BankAccountItem;
    isExpanded?: boolean;
    isPrimarySelected?: boolean;
    onToggleDetails?: () => void;
    onTogglePrimary?: (value: boolean) => void;
    onRemovePress?: () => void;
}

const BankInfoBox: React.FC<{ label: string; value: string }> = ({
    label,
    value,
}) => (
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

/** Main Export */
const BankCard: React.FC<BankCardProps> = ({
    bank,
    isExpanded = false,
    isPrimarySelected = false,
    onToggleDetails,
    onTogglePrimary,
    onRemovePress,
}) => {
    const approvalStatus = bank.approvalStatus?.toUpperCase() || 'UNKNOWN';
    const isApprovalPending = approvalStatus === 'PENDING';
    const isApprovalApproved = approvalStatus === 'APPROVED';
    const isApprovalRejected = approvalStatus === 'REJECTED';
    const isPrimaryApprovedAccount = bank.primary && isApprovalApproved;
    const shouldShowRemoveButton =
        Boolean(onRemovePress) &&
        !isPrimaryApprovedAccount &&
        !isApprovalPending;
    const hasHeaderActions = Boolean(onToggleDetails || shouldShowRemoveButton);
    const showPrimaryControl = Boolean(onTogglePrimary);

    return (
        <View style={styles.np_bank_card}>
            {bank.primary && (
                <View style={styles.np_primary_badge}>
                    <VerifyCheckIcon
                        {...IconProps(11)}
                        fill={colors.np_white}
                    />
                    <Text style={styles.np_primary_badge_text}>Primary</Text>
                </View>
            )}

            <View style={styles.np_bank_card_top}>
                <View style={styles.np_bank_identity_box}>
                    <View style={styles.np_bank_logo_box}>
                        <BankIcon {...IconProps(20)} fill={colors.np_primary} />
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

                {hasHeaderActions && (
                    <View style={styles.np_bank_header_actions}>
                        {onToggleDetails && (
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
                                            {
                                                rotate: isExpanded
                                                    ? '-90deg'
                                                    : '90deg',
                                            },
                                        ],
                                    }}
                                >
                                    <AngleRightIcon
                                        {...IconProps(14)}
                                        fill={colors.np_primary}
                                    />
                                </View>
                            </TouchableOpacity>
                        )}
                        {shouldShowRemoveButton && (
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
                        )}
                    </View>
                )}
            </View>

            {isExpanded && (
                <>
                    {showPrimaryControl && (
                        <View
                            style={[
                                styles.np_primary_toggle_row,
                                !isApprovalApproved &&
                                    styles.np_primary_toggle_disabled,
                            ]}
                        >
                            <Text style={styles.np_primary_toggle_text}>
                                {isApprovalApproved
                                    ? 'Set as Primary'
                                    : 'Primary selection unavailable'}
                            </Text>
                            <ToggleSwitch
                                isActive={isPrimarySelected}
                                onToggle={(value) => onTogglePrimary?.(value)}
                                nagativeText="No"
                                positiveText="Yes"
                                toggleColor={colors.np_primary}
                                disabled={!isApprovalApproved}
                            />
                        </View>
                    )}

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

            <View style={styles.np_approval_status_row}>
                <Text style={styles.np_approval_status_label}>
                    {bank?.operation === 'DELETE'
                        ? 'Deletion Status'
                        : 'Approval Status'}
                </Text>
                <View
                    style={[
                        styles.np_approval_status_badge,
                        isApprovalPending
                            ? styles.np_approval_status_pending
                            : isApprovalApproved
                            ? styles.np_approval_status_approved
                            : isApprovalRejected
                            ? styles.np_approval_status_rejected
                            : styles.np_approval_status_unknown,
                    ]}
                >
                    <Text style={styles.np_approval_status_text}>
                        {approvalStatus}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default BankCard;
