/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

/**Local Import */
import { BankAccountResponseType } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

/**Components */
import ImageBox from '@comp/image-box';

/**Icons */
import DownIcon from '@svgs/down.svg';
import CopyIcon from '@svgs/copy-outline.svg';
import QRCode from '@svgs/qr-code.svg';

/**Styles */
import { AddMoneyOptionsStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

type modalType = 'SELECT_BANK' | 'SHOW_QR';

interface CompanyAccountProps {
    openModal: (type: modalType | null, header: string) => void;
    selectAccountDetails: BankAccountResponseType | null;
    handleCopy: (text: string) => void;
}

const CompanyAccount: React.FC<CompanyAccountProps> = ({
    openModal,
    selectAccountDetails,
    handleCopy,
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const accountType = selectAccountDetails?.accountType
        ? `${
              selectAccountDetails.accountType === 'SAVINGS'
                  ? 'Savings'
                  : 'Current'
          } Account`
        : 'Account type unavailable';

    return (
        <View style={styles.np_company_account_wrapper}>
            <View style={styles.np_bank_selector}>
                <View style={styles.np_bank_wrapper}>
                    <View style={styles.np_image_box}>
                        <ImageBox
                            {...{
                                source: selectAccountDetails?.bankLogoUrl,
                                resizeMode: 'contain',
                            }}
                        />
                    </View>
                    <View style={styles.np_bank_details}>
                        <Text style={styles.np_bank_label}>
                            DEPOSIT ACCOUNT
                        </Text>
                        <Text style={styles.np_bank_name}>
                            {selectAccountDetails?.bankName ?? 'Select bank'}
                        </Text>
                        <Text style={styles.np_account_type}>
                            {accountType}
                        </Text>
                    </View>
                </View>
                <View style={styles.np_account_actions}>
                    <TouchableOpacity
                        style={styles.np_select_action}
                        activeOpacity={0.8}
                        onPress={() => openModal('SELECT_BANK', 'Select Bank')}
                        accessibilityRole="button"
                        accessibilityLabel="Change NinePay bank account"
                    >
                        <Text style={styles.np_select_text}>Change</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.np_expand_action}
                        activeOpacity={0.8}
                        onPress={() => setIsExpanded((value) => !value)}
                        accessibilityRole="button"
                        accessibilityLabel={
                            isExpanded
                                ? 'Hide bank account details'
                                : 'Show bank account details'
                        }
                        accessibilityState={{ expanded: isExpanded }}
                    >
                        <View
                            style={
                                isExpanded
                                    ? styles.np_chevron_expanded
                                    : undefined
                            }
                        >
                            <DownIcon
                                {...IconProps(13)}
                                fill={colors.np_primary}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            {isExpanded ? (
                <>
                    <View style={styles.np_devider} />
                    <View style={styles.np_detail_row}>
                        <View style={styles.np_bank_details}>
                            <Text style={styles.np_account_type}>
                                Account number
                            </Text>
                            <Text
                                style={[
                                    styles.np_bank_name,
                                    styles.np_account_value,
                                ]}
                                numberOfLines={1}
                            >
                                {selectAccountDetails?.accountNumber ?? '--'}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={styles.np_copy_button}
                            activeOpacity={0.8}
                            onPress={() =>
                                handleCopy(
                                    selectAccountDetails?.accountNumber ?? '',
                                )
                            }
                            disabled={!selectAccountDetails?.accountNumber}
                            accessibilityRole="button"
                            accessibilityLabel="Copy account number"
                        >
                            <CopyIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.np_devider} />
                    <View style={styles.np_detail_row}>
                        <View style={styles.np_bank_details}>
                            <Text style={styles.np_account_type}>
                                IFSC Code
                            </Text>
                            <Text
                                style={[
                                    styles.np_bank_name,
                                    styles.np_account_value,
                                ]}
                                numberOfLines={1}
                            >
                                {selectAccountDetails?.ifscCode ?? '--'}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={styles.np_copy_button}
                            activeOpacity={0.8}
                            onPress={() =>
                                handleCopy(selectAccountDetails?.ifscCode ?? '')
                            }
                            disabled={!selectAccountDetails?.ifscCode}
                            accessibilityRole="button"
                            accessibilityLabel="Copy IFSC code"
                        >
                            <CopyIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.np_devider} />
                    <View style={styles.np_button_wrapper}>
                        <TouchableOpacity
                            style={styles.np_action_box}
                            activeOpacity={0.8}
                            onPress={() =>
                                handleCopy(
                                    `${
                                        selectAccountDetails?.accountNumber ??
                                        ''
                                    }\n${selectAccountDetails?.ifscCode ?? ''}`,
                                )
                            }
                            disabled={!selectAccountDetails}
                            accessibilityRole="button"
                            accessibilityLabel="Copy account number and IFSC code"
                        >
                            <View style={styles.np_action_icon_box}>
                                <CopyIcon
                                    {...IconProps(16)}
                                    fill={colors.np_primary}
                                />
                            </View>
                            <Text style={styles.np_action_title}>
                                Copy Both Details
                            </Text>
                        </TouchableOpacity>
                        <View style={styles.np_divider} />
                        <TouchableOpacity
                            style={styles.np_action_box}
                            activeOpacity={0.8}
                            onPress={() =>
                                openModal('SHOW_QR', 'Account QR Code')
                            }
                            disabled={!selectAccountDetails}
                            accessibilityRole="button"
                            accessibilityLabel="Show account QR code"
                        >
                            <View style={styles.np_action_icon_box}>
                                <QRCode
                                    {...IconProps(16)}
                                    fill={colors.np_primary}
                                />
                            </View>

                            <Text style={styles.np_action_title}>
                                Show QR Code
                            </Text>
                        </TouchableOpacity>
                    </View>
                </>
            ) : null}
        </View>
    );
};

export default CompanyAccount;
