/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { formatDate, formatWithCommas, getStatusText } from '@utils';
import { RechargeDetailsProps } from '../../model/trackDetails.model';

/**Components */
import PulseButton from '@comp/pulse-button';
import InfoBox from '@comp/info-box';
import SectionHeader from '@comp/section-header';

/**Styles */
import { TrackDetailsScreenStyles as styles } from '../styles';

const RechargeDetails: React.FC<RechargeDetailsProps> = ({
    getStatusColor,
    rechargeDetailsData,
    headerType,
}) => {
    const type = headerType === 'manual';

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        {...{
                            value: getStatusText(
                                rechargeDetailsData?.status ??
                                    rechargeDetailsData?.transactionPaymentStatus,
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
                <SectionHeader
                    title="Recharge Information"
                    subtitle="Transaction and payment details"
                    style={styles.np_header_box}
                />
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
                    <SectionHeader
                        title="Bank Information"
                        subtitle="Destination account details"
                        style={styles.np_header_box}
                    />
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
