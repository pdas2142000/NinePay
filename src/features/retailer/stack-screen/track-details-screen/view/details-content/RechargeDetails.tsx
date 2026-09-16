/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { RechargeDetailsProps } from '../../model/trackDetails.model';
import useRechargeDetailsContentViewModel from '../../viewmodel/useRechargeDetailsContentViewModel';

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
    const viewModel = useRechargeDetailsContentViewModel({
        data: rechargeDetailsData,
        headerType,
        getStatusColor,
    });

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        {...{
                            value: viewModel.statusText,
                            color: viewModel.statusColor,
                        }}
                    />
                </View>
                <Text style={styles.np_status_date}>{viewModel.createdAt}</Text>
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Recharge Information"
                    subtitle="Transaction and payment details"
                    style={styles.np_header_box}
                />
                <InfoBox
                    {...{
                        title: viewModel.isManualRecharge
                            ? 'Recharge Request ID'
                            : 'Transaction ID',
                        value: viewModel.requestId,
                    }}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        {...{
                            title: 'Amount',
                            value: viewModel.amount,
                        }}
                    />
                    <InfoBox
                        {...{
                            title: 'Payment Mode',
                            value: viewModel.paymentMode,
                        }}
                    />
                </View>
                <InfoBox
                    {...{
                        title: viewModel.isManualRecharge
                            ? 'Transaction ID'
                            : 'Status message',
                        value: viewModel.transactionValue,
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
