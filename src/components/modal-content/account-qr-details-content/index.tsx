import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { AccountQRDetailsContentstyles as styles } from './styles';
import ImageBox from '@comp/image-box/ImageBox';
import ShieldCheck from '@svgs/shield-check.svg';
import RupeeCheck from '@svgs/rupee.svg';
import { colors, IconProps, ms } from '../../../theme';
import CopyIcon from '@svgs/copy-outline.svg';
import { BankAccountResponseType } from '@models/content-models/wallet/wallet.model';

interface AccountQRDetailsContentProps {
    selectAccountDetails: BankAccountResponseType | null;
    handleCopy: (text: string) => void;
}

const AccountQRDetailsContent: React.FC<AccountQRDetailsContentProps> = ({
    selectAccountDetails,
    handleCopy,
}) => {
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
            value: selectAccountDetails?.branchName,
        },
    ];
    return (
        <View>
            <Text style={styles.np_header_text}>
                Scan and pay to this account{' '}
            </Text>
            <View style={styles.np_qr_info_box}>
                <View style={styles.np_bank_info_header}>
                    <View style={styles.np_image_box}>
                        <ImageBox
                            {...{
                                source: selectAccountDetails?.bankLogoUrl,
                                resizeMode: 'contain',
                            }}
                        />
                    </View>
                    <View style={styles.np_bank_details}>
                        <Text style={styles.np_bank_name}>
                            State Bank of India
                        </Text>
                        <Text style={styles.np_account_type}>Savings</Text>
                    </View>
                </View>
                <View style={styles.np_verified_box}>
                    <ShieldCheck {...IconProps(15)} fill={colors.np_green} />
                    <Text style={styles.np_verified_text}>
                        Verified Account
                    </Text>
                </View>
                <View style={styles.np_qr_box}>
                    <ImageBox
                        {...{
                            source: selectAccountDetails?.qrCodeUrl,
                            resizeMode: 'cover',
                        }}
                    />
                </View>
                <View style={[styles.np_devider, { marginTop: ms(15) }]} />
                <View>
                    {accountDetails.map((item, index) => (
                        <AccountInfoRow
                            key={item.label}
                            label={item.label ?? ''}
                            value={item.value ?? ''}
                            showDivider={index !== accountDetails.length - 1}
                            handleCopy={handleCopy}
                        />
                    ))}
                </View>
            </View>
            <View style={styles.np_qr_footer}>
                <ShieldCheck {...IconProps(17)} fill={colors.np_primary} />
                <Text
                    style={[styles.np_account_type, styles.np_qr_footer_text]}
                >
                    This QR code is securely generated{'\n'}for receiving
                    payments.
                </Text>
            </View>
        </View>
    );
};

export default AccountQRDetailsContent;

interface AccountInfoRowProps {
    label: string;
    value: string;
    showDivider?: boolean;
    handleCopy: (text: string) => void;
    type?: string;
    isCopy?: boolean;
    status?: string;
}

export const AccountInfoRow: React.FC<AccountInfoRowProps> = ({
    label,
    value,
    showDivider = true,
    handleCopy,
    type,
    isCopy,
    status,
}) => {
    return (
        <>
            <View style={styles.np_account_header}>
                {type === 'PAYMENT_STATUS' ? (
                    <>
                        <Text style={styles.np_status_lable}>{label}</Text>
                        <View style={styles.np_status_box}>
                            <View style={styles.np_status_value_box}>
                                {label === 'Amount' && (
                                    <RupeeCheck
                                        {...IconProps(11)}
                                        fill={
                                            status === 'success'
                                                ? colors.np_green
                                                : colors.np_error
                                        }
                                    />
                                )}
                                <Text
                                    style={[
                                        styles.np_status_value,
                                        {
                                            color:
                                                status === 'success'
                                                    ? colors.np_green
                                                    : status === 'failed'
                                                    ? colors.np_error
                                                    : colors.np_text,
                                        },
                                    ]}
                                >
                                    {value}
                                </Text>
                            </View>
                            {isCopy && (
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => handleCopy(value)}
                                >
                                    <CopyIcon
                                        {...IconProps(16)}
                                        fill={colors.np_text}
                                    />
                                </TouchableOpacity>
                            )}
                        </View>
                    </>
                ) : (
                    <>
                        <View style={styles.np_bank_details}>
                            <Text style={styles.np_account_type}>{label}</Text>
                            <Text style={styles.np_bank_name}>{value}</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.np_copy_button}
                            activeOpacity={0.8}
                            onPress={() => handleCopy(value)}
                        >
                            <CopyIcon
                                {...IconProps(18)}
                                fill={colors.np_primary}
                            />
                        </TouchableOpacity>
                    </>
                )}
            </View>

            {showDivider && <View style={styles.np_devider} />}
        </>
    );
};
