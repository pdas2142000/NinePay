import React from 'react';
import { Text, View } from 'react-native';
import { AnimatedFlatList } from '@comp/animated-list';
import RequestListCard from '@comp/request-list-card';
import { navigate } from '@navigation/navigationService';
import RupeeIcon from '@svgs/rupee.svg';
import { colors, IconProps } from '@theme';
import { formatDate, formatText, formatWithCommas } from '@utils';
import type { RechargeHistoryItem } from '../../model/historyDetails.model';
import { HistoryDetailsScreenStyles as styles } from '../styles';

const RechargeHistoryDetails: React.FC<{ historyData: RechargeHistoryItem[] }> = ({ historyData }) => (
    <AnimatedFlatList
        data={historyData}
        keyExtractor={(item) => item.transactionId}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        itemSpacing={12}
        contentContainerStyle={styles.np_history_list}
        renderItem={({ item }) => {
            const status = item.status?.toUpperCase();
            const statusColor = status === 'SUCCESS'
                ? colors.np_green
                : status === 'FAILED' ? colors.np_error : colors.np_orange;
            return (
                <RequestListCard
                    date={formatDate(item.createdAt, 'Do MMM YYYY')}
                    title={item.accountNumber}
                    subtitle={item.requestId}
                    status={formatText(item.status)}
                    statusColor={statusColor}
                    accessibilityLabel={`Open recharge details for ${item.accountNumber}`}
                    actionMeta={
                        <View style={styles.np_amount_box}>
                            <RupeeIcon {...IconProps(11)} fill={colors.np_primary_dark} />
                            <Text style={styles.np_amount_text}>{formatWithCommas(item.amount)}</Text>
                        </View>
                    }
                    onPress={() => navigate('TrackDetailsScreen', {
                        id: item.requestId,
                        type: 'RECHARGE_HISTORY',
                    })}
                />
            );
        }}
    />
);

export default RechargeHistoryDetails;
