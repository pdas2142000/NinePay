import { View, Text } from 'react-native';
import React from 'react';
import { TrackDetailsScreenStyles as styles } from './styles';
import PluseButton from '@comp/pluse-button/PluseButton';
import { formatDate, formatText, formatWithCommas } from '../../../../../utils';
import InfoBox from '@comp/info-box';
import { colors, IconProps } from '../../../../../theme';
import CategoryIcon from '@svgs/category.svg';
import DmtIcon from '@svgs/dmt.svg';
import { RechargeDetailsProps } from '../model/trackDetails.model';

const RechargeDetails: React.FC<RechargeDetailsProps> = ({
    getStatusColor,
    rechargeDetailsData,
    headerType,
}) => {
    const type = headerType === 'manual';

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={{ alignSelf: 'flex-start' }}>
                    <PluseButton
                        {...{
                            value: formatText(
                                rechargeDetailsData?.status ??
                                    rechargeDetailsData?.transactionPaymentStatus ??
                                    '--',
                            ),
                            color: getStatusColor(
                                rechargeDetailsData?.status ??
                                    rechargeDetailsData?.transactionPaymentStatus ??
                                    '--',
                            ),
                        }}
                    />
                </View>
                <Text style={styles.np_status_date}>
                    {formatDate(
                        rechargeDetailsData?.createdAt,
                        'Do MMM YYYY hh:mm A',
                    )}
                </Text>
            </View>

            <View style={styles.np_info_container}>
                <View style={styles.np_header_box}>
                    <CategoryIcon {...IconProps(15)} fill={colors.np_primary} />
                    <Text style={styles.np_header_text}>
                        Recharge Information
                    </Text>
                </View>
                <InfoBox
                    {...{
                        title: type ? 'Recharge Request ID' : 'Transaction ID',
                        value:
                            rechargeDetailsData?.customeRechargeRequestId ??
                            rechargeDetailsData?.orderId ??
                            '--',
                    }}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        {...{
                            title: 'Amount',
                            value: formatWithCommas(
                                rechargeDetailsData?.amount,
                            ),
                        }}
                    />
                    <InfoBox
                        {...{
                            title: 'Payment Mode',
                            value: (
                                rechargeDetailsData?.paymentMode ??
                                rechargeDetailsData?.chmod ??
                                '--'
                            ).toUpperCase(),
                        }}
                    />
                </View>
                <InfoBox
                    {...{
                        title: type ? 'Transaction ID' : 'Status message',
                        value:
                            rechargeDetailsData?.transactionId ??
                            rechargeDetailsData?.statusMessage ??
                            '--',
                    }}
                />
            </View>
            {headerType === 'manual' && (
                <View style={styles.np_info_container}>
                    <View style={styles.np_header_box}>
                        <DmtIcon {...IconProps(14)} fill={colors.np_primary} />
                        <Text style={styles.np_header_text}>
                            Bank Information
                        </Text>
                    </View>
                    <InfoBox
                        {...{
                            title: 'Bank Name',
                            value: (
                                rechargeDetailsData?.companyBankName ?? '--'
                            ).toUpperCase(),
                        }}
                    />
                    <View style={styles.np_wrapper_info_box}>
                        <InfoBox
                            {...{
                                title: 'Account Number',
                                value:
                                    rechargeDetailsData?.companyAccountNumber ??
                                    '--',
                            }}
                        />
                        <InfoBox
                            {...{
                                title: 'IFSC Code',
                                value:
                                    rechargeDetailsData?.companyIfscCode ??
                                    '--',
                            }}
                        />
                    </View>
                    <View style={styles.np_wrapper_info_box}>
                        <InfoBox
                            {...{
                                title: 'Account holder name',
                                value:
                                    rechargeDetailsData?.companyAccountHolderName ??
                                    '--',
                            }}
                        />
                        <InfoBox
                            {...{
                                title: 'Branch name',
                                value: rechargeDetailsData?.branchName ?? '--',
                            }}
                        />
                    </View>
                </View>
            )}
        </>
    );
};

export default RechargeDetails;
