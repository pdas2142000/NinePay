import React, { useMemo } from 'react';
import { Text, View } from 'react-native';

import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';
import DetailsCommercials from '@comp/details-commercials';
import { formatDate, formatWithCommas, getStatusText } from '@utils';
import { DENOMINATION_CONFIGS } from '@features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/model/denomination.config';

import type { PaymentRequestDetailsProps } from '../../model/trackDetails.model';
import { TrackDetailsScreenStyles as styles } from '../styles';

const PaymentRequestDetails: React.FC<PaymentRequestDetailsProps> = ({
    paymentRequestDetailsData: data,
    getStatusColor,
}) => {
    const calculationDetails = data.calculationDetails;
    const commercialDetails = useMemo(() => {
        if (!calculationDetails) {
            return null;
        }

        return {
            items: [
                {
                    label: 'Gross Amount',
                    value: calculationDetails.grossAmount,
                },
                {
                    label: 'Commission',
                    value: calculationDetails.commissionAmount,
                    hint: `${
                        calculationDetails.commissionRate
                    }% ${calculationDetails.commissionType.toLowerCase()}`,
                },
                {
                    label: 'Surcharge',
                    value: calculationDetails.surchargeAmount,
                    hint: `${
                        calculationDetails.surchargeRate
                    }% ${calculationDetails.surchargeType.toLowerCase()}`,
                },
                {
                    label: 'GST',
                    value: calculationDetails.gstAmount,
                    hint: `${calculationDetails.gstRate}% GST`,
                },
                {
                    label: 'TDS',
                    value: -Math.abs(calculationDetails.tdsAmount),
                    hint: `${calculationDetails.tdsRate}% TDS`,
                },
            ].filter((item) => Number(item.value) !== 0),
            total: calculationDetails.clientPayableAmount,
            totalLabel: 'Final Payable Amount',
        };
    }, [calculationDetails]);

    const denominationRows = useMemo(
        () =>
            DENOMINATION_CONFIGS.map((config) => {
                const count = Number(
                    data.denominationJson?.[config.value] ?? 0,
                );
                return { ...config, count, amount: config.value * count };
            }),
        [data.denominationJson],
    );
    const totalNotes = denominationRows.reduce(
        (sum, row) => sum + row.count,
        0,
    );
    const totalAmount = denominationRows.reduce(
        (sum, row) => sum + row.amount,
        0,
    );

    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        value={getStatusText(data.status)}
                        color={getStatusColor(
                            data.status === 'PENDING_ADMIN'
                                ? 'PENDING'
                                : data.status,
                        )}
                    />
                </View>
                <Text style={styles.np_status_date}>
                    {formatDate(
                        data.updatedAt ?? data.submittedAt,
                        'Do MMM YYYY, hh:mm A',
                    )}
                </Text>
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Payment Information"
                    subtitle="Cash collection request details"
                    style={styles.np_header_box}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Amount"
                        value={`\u20B9${formatWithCommas(data.amount)}`}
                    />
                    <InfoBox
                        title="Collection Number"
                        value={data.collectionNumber ?? '--'}
                    />
                </View>
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox title="MIS Date" value={data.misDate ?? '--'} />
                    <InfoBox
                        title="UTR Number"
                        value={data.utrNumber ?? '--'}
                    />
                </View>
            </View>

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Client Information"
                    subtitle="Collection contact details"
                    style={styles.np_header_box}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        title="Client Code"
                        value={data.clientCode ?? '--'}
                    />
                    <InfoBox
                        title="Employee ID"
                        value={data.clientEmpId ?? '--'}
                    />
                </View>
            </View>

            {data.status === 'SUCCESS' && commercialDetails && (
                <DetailsCommercials
                    {...{
                        title: 'Commission and Surcharge',
                        subtitle: 'View all charges and deductions',
                        details: commercialDetails,
                    }}
                />
            )}

            <View style={styles.np_info_container}>
                <SectionHeader
                    title="Collection Address"
                    subtitle="Pickup location details"
                    style={styles.np_header_box}
                />
                <InfoBox
                    title="Address"
                    value={data.location ?? data.fullAddress ?? '--'}
                />
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox title="District" value={data.district ?? '--'} />
                    <InfoBox title="State" value={data.state ?? '--'} />
                </View>
                {/* <InfoBox title="Pincode" value={data.pincode ?? '--'} /> */}
            </View>

            {data.denominationJson && (
                <View style={styles.np_info_container}>
                    <SectionHeader
                        title="Denomination"
                        subtitle="Collected notes and coins"
                        style={styles.np_header_box}
                    />
                    <View style={styles.np_denomination_card}>
                        <View style={styles.np_denomination_header_row}>
                            <View style={styles.np_denomination_column}>
                                <Text
                                    style={styles.np_denomination_header_text}
                                >
                                    Denomination
                                </Text>
                            </View>
                            <View style={styles.np_denomination_count_column}>
                                <Text
                                    style={styles.np_denomination_header_text}
                                >
                                    Count
                                </Text>
                            </View>
                            <View style={styles.np_denomination_amount_column}>
                                <Text
                                    style={styles.np_denomination_header_text}
                                >
                                    Amount
                                </Text>
                            </View>
                        </View>
                        {denominationRows.map((row, index) => {
                            const DenominationImage = row.Image;
                            return (
                                <View
                                    key={row.value}
                                    style={[
                                        styles.np_denomination_row,
                                        index === denominationRows.length - 1 &&
                                            styles.np_denomination_last_row,
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.np_denomination_column,
                                            styles.np_denomination_info,
                                        ]}
                                    >
                                        <View
                                            style={
                                                row.isCoin
                                                    ? styles.np_denomination_coin
                                                    : styles.np_denomination_note
                                            }
                                        >
                                            <DenominationImage
                                                width="100%"
                                                height="100%"
                                            />
                                        </View>
                                        <Text
                                            style={styles.np_denomination_value}
                                        >
                                            {'\u20B9'}
                                            {row.value}
                                        </Text>
                                    </View>
                                    <View
                                        style={
                                            styles.np_denomination_count_column
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.np_denomination_cell_text
                                            }
                                        >
                                            {row.count}
                                        </Text>
                                    </View>
                                    <View
                                        style={
                                            styles.np_denomination_amount_column
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.np_denomination_cell_text
                                            }
                                        >
                                            {'\u20B9'}
                                            {formatWithCommas(row.amount)}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                        <View style={styles.np_denomination_footer}>
                            <Text style={styles.np_denomination_total_count}>
                                Total Items: {totalNotes}
                            </Text>
                            <Text style={styles.np_denomination_total_amount}>
                                Total: {'\u20B9'}
                                {formatWithCommas(totalAmount)}
                            </Text>
                        </View>
                    </View>
                </View>
            )}
        </>
    );
};

export default PaymentRequestDetails;
