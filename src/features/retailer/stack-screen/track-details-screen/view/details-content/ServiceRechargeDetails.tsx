import React from 'react';
import { Text, View } from 'react-native';
import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';
import { formatDate, formatText, formatWithCommas } from '@utils';
import type { RechargeHistoryItem } from '../../../history-details-screen/model/historyDetails.model';
import { TrackDetailsScreenStyles as styles } from '../styles';

interface ServiceRechargeDetailsProps {
    data: RechargeHistoryItem;
    getStatusColor: (status: string) => string;
}

const operatorNames = new Map<string, string>([
    ['DTV', 'Dish TV'],
    ['A', 'Airtel'],
    ['VDTV', 'Videocon D2H'],
    ['SUND', 'Sun Direct'],
    ['ADT', 'Airtel Digital TV'],
    ['TSKY', 'Tata Sky'],
    ['BSNLT', 'BSNL Tariff'],
    ['BSNL', 'BSNL'],
    ['VI', 'VI (Vodafone-Idea)'],
    ['JIO', 'JIO'],
]);

const ServiceRechargeDetails: React.FC<ServiceRechargeDetailsProps> = ({
    data,
    getStatusColor,
}) => (
    <>
        <View style={styles.np_status_container}>
            <View style={styles.np_status_badge_box}>
                <PulseButton
                    value={formatText(data.status)}
                    color={getStatusColor(data.status)}
                />
            </View>
            <Text style={styles.np_status_date}>
                {formatDate(data.createdAt, 'Do MMM YYYY hh:mm A')}
            </Text>
        </View>
        <View style={styles.np_info_container}>
            <SectionHeader
                title="Recharge Information"
                subtitle="Transaction and recharge details"
                style={styles.np_header_box}
            />
            <InfoBox title="Request ID" value={data.requestId || '--'} />
            <View style={styles.np_wrapper_info_box}>
                <InfoBox title="Number" value={data.accountNumber || '--'} />
                <InfoBox
                    title="Amount"
                    value={`₹${formatWithCommas(data.amount)}`}
                />
            </View>
            <InfoBox
                title="Operator"
                value={
                    operatorNames.get(data.operatorCode?.trim().toUpperCase()) ??
                    (data.operatorCode?.trim() || '--')
                }
            />
            <InfoBox 
                title="Updated At"
                value={
                    data.updatedAt
                        ? formatDate(data.updatedAt, 'Do MMM YYYY hh:mm A')
                        : '--'
                }
            />
            <InfoBox title="Message" value={data.providerMessage || '--'} />
        </View>
    </>
);

export default ServiceRechargeDetails;
