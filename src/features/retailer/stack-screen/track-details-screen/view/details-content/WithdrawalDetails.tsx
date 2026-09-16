/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import type { WithdrawalDetailsProps } from '../../model/trackDetails.model';
import useWithdrawalDetailsContentViewModel from '../../viewmodel/useWithdrawalDetailsContentViewModel';
import { formatWithCommas } from '@utils';

/** Components */
import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';

/** Styles */
import { TrackDetailsScreenStyles as styles } from '../styles';

const WithdrawalDetails: React.FC<WithdrawalDetailsProps> = ({
    withdrawalDetailsData,
    getStatusColor,
}) => {
    const viewModel = useWithdrawalDetailsContentViewModel(
        withdrawalDetailsData,
        getStatusColor,
    );

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        value={viewModel.statusText}
                        color={viewModel.statusColor}
                    />
                </View>
                <Text style={styles.np_status_date}>{viewModel.updatedAt}</Text>
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Withdrawal Information"
                    subtitle="Request amount and current status"
                    style={styles.np_header_box}
                />
                <InfoBox
                    title="Withdrawal Request ID"
                    value={
                        withdrawalDetailsData.customeWithdrawRequestId ?? '--'
                    }
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Amount"
                        value={`₹${formatWithCommas(
                            withdrawalDetailsData.amount,
                        )}`}
                    />
                    <InfoBox title="Action" value={viewModel.action} />
                </View>
                {viewModel.remarks && (
                    <InfoBox title="Remarks" value={viewModel.remarks} />
                )}
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Bank Information"
                    subtitle="Beneficiary account details"
                    style={styles.np_header_box}
                />
                <InfoBox
                    title="Beneficiary Name"
                    value={withdrawalDetailsData.beneficiaryName ?? '--'}
                />
                <InfoBox
                    title="Bank Name"
                    value={withdrawalDetailsData.bankName ?? '--'}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Account Number"
                        value={withdrawalDetailsData.accountNumber ?? '--'}
                    />
                    <InfoBox
                        title="IFSC Code"
                        value={withdrawalDetailsData.ifscCode ?? '--'}
                    />
                </View>
            </View>

            {viewModel.hasContactDetails && (
                <View style={styles.np_info_container}>
                    <SectionHeader
                        title="Contact Information"
                        subtitle="Account contact details"
                        style={styles.np_header_box}
                    />
                    <InfoBox
                        title="Phone Number"
                        value={withdrawalDetailsData.phone || '--'}
                    />
                    <InfoBox
                        title="Email Address"
                        value={withdrawalDetailsData.email || '--'}
                    />
                </View>
            )}
        </>
    );
};

export default WithdrawalDetails;
