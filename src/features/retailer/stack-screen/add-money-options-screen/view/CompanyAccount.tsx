import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { AddMoneyOptionsStyles as styles } from './styles';
import DownIcon from '@svgs/down.svg';
import { colors, IconProps, ms } from '../../../../../theme';
import ImageBox from '@comp/image-box/ImageBox';
import CopyIcon from '@svgs/copy-outline.svg';
import QRCode from '@svgs/qr-code.svg';
import { BankAccountResponseType } from '@features/retailer/tab-screen/wallet-screen/model/wallet.model';

type modalType = 'ONLINE' | 'MANUAL' | 'SELECT_BANK' | 'SHOW_QR';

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
    return (
        <View style={styles.np_company_account_wrapper}>
            <TouchableOpacity
                style={styles.np_account_header}
                activeOpacity={0.8}
                onPress={() => openModal('SELECT_BANK', 'Select Bank')}
            >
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
                        <Text style={styles.np_bank_name}>
                            {selectAccountDetails?.bankName} {''}
                        </Text>
                        <Text style={styles.np_account_type}>
                            {`${
                                selectAccountDetails?.accountType === 'SAVINGS'
                                    ? 'Savings'
                                    : 'Current'
                            } Account`}
                        </Text>
                    </View>
                </View>
                <DownIcon {...IconProps(18)} fill={colors.np_text} />
            </TouchableOpacity>
            <View style={[styles.np_devider, { marginTop: ms(5) }]} />
            <View style={styles.np_account_header}>
                <View style={styles.np_bank_details}>
                    <Text style={styles.np_account_type}>Account number</Text>
                    <Text style={styles.np_bank_name}>
                        {selectAccountDetails?.accountNumber ?? '--'}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.np_copy_button}
                    activeOpacity={0.8}
                    onPress={() =>
                        handleCopy(selectAccountDetails?.accountNumber ?? '')
                    }
                >
                    <CopyIcon {...IconProps(18)} fill={colors.np_primary} />
                </TouchableOpacity>
            </View>
            <View style={[styles.np_devider, { marginTop: ms(5) }]} />
            <View style={styles.np_account_header}>
                <View style={styles.np_bank_details}>
                    <Text style={styles.np_account_type}>IFSC Code</Text>
                    <Text style={styles.np_bank_name}>
                        {selectAccountDetails?.ifscCode ?? '--'}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.np_copy_button}
                    activeOpacity={0.8}
                    onPress={() =>
                        handleCopy(selectAccountDetails?.ifscCode ?? '')
                    }
                >
                    <CopyIcon {...IconProps(18)} fill={colors.np_primary} />
                </TouchableOpacity>
            </View>
            <View style={styles.np_devider} />
            <View style={styles.np_button_wrapper}>
                <TouchableOpacity
                    style={styles.np_action_box}
                    activeOpacity={0.8}
                    onPress={() =>
                        handleCopy(
                            `${selectAccountDetails?.accountNumber}\n${selectAccountDetails?.ifscCode}`,
                        )
                    }
                >
                    <CopyIcon {...IconProps(18)} fill={colors.np_primary} />
                    <Text style={styles.np_action_title}>
                        Copy Both Details
                    </Text>
                </TouchableOpacity>
                <View style={styles.np_divider} />
                <TouchableOpacity
                    style={styles.np_action_box}
                    activeOpacity={0.8}
                    onPress={() => openModal('SHOW_QR', 'Account QR Code')}
                >
                    <QRCode {...IconProps(18)} fill={colors.np_primary} />

                    <Text style={styles.np_action_title}>Show QR Code</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default CompanyAccount;
