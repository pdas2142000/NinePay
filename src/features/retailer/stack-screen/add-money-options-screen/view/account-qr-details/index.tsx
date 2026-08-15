/**React Imports */
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

/**Local Import */
import { BankAccountResponseType } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

/**Components */
import ImageBox from '@comp/image-box';
import NoticeCard from '@comp/notice-card';

/**Icons */
import CopyIcon from '@svgs/copy-outline.svg';
import ShieldCheck from '@svgs/shield-check.svg';

/**Styles */
import { AccountQRDetailsContentstyles as styles } from './styles';
import { colors, IconProps } from '@theme';

interface AccountQRDetailsContentProps {
    selectAccountDetails: BankAccountResponseType | null;
    handleCopy: (text: string) => void;
}

const AccountQRDetailsContent: React.FC<AccountQRDetailsContentProps> = ({
    selectAccountDetails,
    handleCopy,
}) => {
    const accountType = selectAccountDetails?.accountType
        ? `${
              selectAccountDetails.accountType === 'SAVINGS'
                  ? 'Savings'
                  : 'Current'
          } Account`
        : 'Account type unavailable';

    const accountDetails = [
        {
            label: 'Account Holder Name',
            value: selectAccountDetails?.accountHolderName ?? '',
        },
        {
            label: 'Account Number',
            value: selectAccountDetails?.accountNumber ?? '',
        },
        {
            label: 'IFSC Code',
            value: selectAccountDetails?.ifscCode ?? '',
        },
        {
            label: 'Branch Name',
            value: selectAccountDetails?.branchName ?? '',
        },
    ];

    return (
        <View style={styles.np_container}>
            <Text style={styles.np_header_text}>Scan and pay</Text>
            <Text style={styles.np_header_description}>
                Use this QR code or copy the verified account details below.
            </Text>

            <View style={styles.np_qr_info_box}>
                <View style={styles.np_bank_info_header}>
                    <View style={styles.np_bank_identity}>
                        <View style={styles.np_image_box}>
                            <ImageBox
                                source={selectAccountDetails?.bankLogoUrl}
                                resizeMode="cover"
                            />
                        </View>
                        <View style={styles.np_bank_details}>
                            <Text style={styles.np_bank_name} numberOfLines={1}>
                                {selectAccountDetails?.bankName ??
                                    'Bank unavailable'}
                            </Text>
                            <Text style={styles.np_account_type}>
                                {accountType}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.np_verified_box}>
                        <ShieldCheck
                            {...IconProps(13)}
                            fill={colors.np_green}
                        />
                        <Text style={styles.np_verified_text}>Verified</Text>
                    </View>
                </View>

                <View style={styles.np_qr_box}>
                    <ImageBox
                        source={selectAccountDetails?.qrCodeUrl}
                        resizeMode="cover"
                    />
                </View>

                <View style={styles.np_qr_devider} />
                <View>
                    {accountDetails.map((item, index) => (
                        <AccountInfoRow
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            showDivider={index !== accountDetails.length - 1}
                            handleCopy={handleCopy}
                        />
                    ))}
                </View>
            </View>

            <NoticeCard
                title="Secure payments"
                description="This QR code is securely generated for receiving payments."
                icon={
                    <ShieldCheck {...IconProps(16)} fill={colors.np_primary} />
                }
                style={styles.np_qr_notice}
            />
        </View>
    );
};

export default AccountQRDetailsContent;

interface AccountInfoRowProps {
    label: string;
    value: string;
    showDivider?: boolean;
    handleCopy: (text: string) => void;
}

export const AccountInfoRow: React.FC<AccountInfoRowProps> = ({
    label,
    value,
    showDivider = true,
    handleCopy,
}) => (
    <>
        <View style={styles.np_account_header}>
            <View style={styles.np_bank_details}>
                <Text style={styles.np_account_type}>{label}</Text>
                <Text style={styles.np_bank_name} numberOfLines={1}>
                    {value || '--'}
                </Text>
            </View>
            <TouchableOpacity
                style={styles.np_copy_button}
                activeOpacity={0.8}
                onPress={() => handleCopy(value)}
                disabled={!value}
                accessibilityRole="button"
                accessibilityLabel={`Copy ${label.toLowerCase()}`}
            >
                <CopyIcon {...IconProps(18)} fill={colors.np_primary} />
            </TouchableOpacity>
        </View>
        {showDivider && <View style={styles.np_devider} />}
    </>
);
