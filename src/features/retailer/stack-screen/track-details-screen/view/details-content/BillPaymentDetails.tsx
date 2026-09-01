/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Local Imports */
import type { BillPaymentDetailsProps } from '../../model/trackDetails.model';

/**Components */
import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';
import ActionListCard from '@comp/action-list-card';

/**Navigation */
import { navigate } from '@navigation/navigationService';

/**Icons */
import ComplaintIcon from '@svgs/terms-check.svg';

/**Utils */
import { formatDate, formatText, formatWithCommas } from '@utils';

/**Styles */
import { TrackDetailsScreenStyles as styles } from '../styles';
import { colors, IconProps } from '@theme';

const BillPaymentDetails: React.FC<BillPaymentDetailsProps> = ({
    billPaymentData,
    getStatusColor,
}) => {
    const detailedData =
        'paymentRequestId' in billPaymentData ? billPaymentData : null;

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        value={formatText(billPaymentData.status)}
                        color={getStatusColor(billPaymentData.status)}
                    />
                </View>
                <Text style={styles.np_status_date}>
                    {formatDate(
                        billPaymentData.transactionDate,
                        'Do MMM YYYY hh:mm A',
                    )}
                </Text>
            </View>
            <ActionListCard
                title="Raise Complaint"
                subtitle="Report an issue with this bill payment"
                leading={
                    <ComplaintIcon
                        {...IconProps(20)}
                        fill={colors.np_primary}
                    />
                }
                onPress={() =>
                    navigate('RaiseComplaintScreen', {
                        referenceId: billPaymentData.referenceId,
                    })
                }
                accessibilityLabel="Raise complaint for this bill payment"
                showChevron
            />

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Payment Summary"
                    subtitle="Amount and charges"
                    style={styles.np_header_box}
                />
                <InfoBox
                    title="Total Amount"
                    value={`₹ ${formatWithCommas(billPaymentData.totalAmount)}`}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Bill Amount"
                        value={`₹ ${formatWithCommas(billPaymentData.amount)}`}
                    />
                    <InfoBox
                        title="Convenience Fee"
                        value={`₹ ${formatWithCommas(
                            billPaymentData.convenienceFee,
                        )}`}
                    />
                </View>
                {'failureReason' in billPaymentData &&
                billPaymentData.failureReason ? (
                    <InfoBox
                        title="Failure Reason"
                        value={billPaymentData.failureReason}
                    />
                ) : null}
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Bill Information"
                    subtitle="Service provider and customer details"
                    style={styles.np_header_box}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Biller"
                        value={billPaymentData.billerName}
                    />
                    <InfoBox
                        title="Customer Name"
                        value={billPaymentData.customerName}
                    />
                </View>
                {billPaymentData.customerParams.map((param) => (
                    <InfoBox
                        key={param.key}
                        title={param.label}
                        value={param.value}
                    />
                ))}
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Transaction Information"
                    subtitle="Payment identifiers and mode"
                    style={styles.np_header_box}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Payment Mode"
                        value={formatText(billPaymentData.paymentMode)}
                    />
                    {detailedData?.paymentChannel ? (
                        <InfoBox
                            title="Payment Channel"
                            value={formatText(detailedData.paymentChannel)}
                        />
                    ) : null}
                </View>
                <InfoBox
                    title="Transaction ID"
                    value={
                        detailedData?.ninepayTransctionCustomId ||
                        billPaymentData.transactionId
                    }
                />
                {detailedData?.paymentRequestId ? (
                    <InfoBox
                        title="Payment Request ID"
                        value={detailedData.paymentRequestId}
                    />
                ) : null}
                {detailedData?.fetchRequestId &&
                detailedData.fetchRequestId !==
                    detailedData.paymentRequestId ? (
                    <InfoBox
                        title="Fetch Request ID"
                        value={detailedData.fetchRequestId}
                    />
                ) : null}
                {detailedData?.providerStatus ? (
                    <InfoBox
                        title="Provider Status"
                        value={formatText(detailedData.providerStatus)}
                    />
                ) : null}
            </View>

            {detailedData ? (
                <View style={styles.np_info_container}>
                    <SectionHeader
                        title="Transaction Timeline"
                        subtitle="Payment processing timestamps"
                        style={styles.np_header_box}
                    />
                    <InfoBox
                        title="Initiated At"
                        value={formatDate(
                            detailedData.initiatedAt,
                            'Do MMM YYYY hh:mm:ss A',
                        )}
                    />
                    {detailedData.completedAt ? (
                        <InfoBox
                            title="Completed At"
                            value={formatDate(
                                detailedData.completedAt,
                                'Do MMM YYYY hh:mm:ss A',
                            )}
                        />
                    ) : null}
                </View>
            ) : null}
        </>
    );
};

export default BillPaymentDetails;
