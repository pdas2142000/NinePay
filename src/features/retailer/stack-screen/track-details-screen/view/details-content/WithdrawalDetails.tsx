/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Local Imports */
import type { WithdrawalDetailsProps } from '../../model/trackDetails.model';
import {
    formatDate,
    formatText,
    formatWithCommas,
    getStatusText,
} from '@utils';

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
    const status = withdrawalDetailsData.status ?? '--';
    const remarks = withdrawalDetailsData.remarks?.trim();

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        value={getStatusText(status)}
                        color={getStatusColor(status)}
                    />
                </View>
                <Text style={styles.np_status_date}>
                    {formatDate(
                        withdrawalDetailsData.updatedAt ??
                            withdrawalDetailsData.createdAt,
                        'Do MMM YYYY hh:mm A',
                    )}
                </Text>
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
                    <InfoBox
                        title="Action"
                        value={formatText(
                            withdrawalDetailsData.action ?? status,
                        )}
                    />
                </View>
                {remarks && <InfoBox title="Remarks" value={remarks} />}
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

            {(withdrawalDetailsData.phone || withdrawalDetailsData.email) && (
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
