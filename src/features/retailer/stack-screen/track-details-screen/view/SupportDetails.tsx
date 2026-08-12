import { View, Text } from 'react-native';
import React from 'react';
import InfoBox from '@comp/info-box';
import { formatDate, formatText } from '@utils';
import { TrackDetailsScreenStyles as styles } from './styles';
import PulseButton from '@comp/pulse-button';
import { SupportDetailsProps } from '../model/trackDetails.model';

const SupportDetails: React.FC<SupportDetailsProps> = ({
    supportDetailsData,
    getStatusColor,
}) => {
    return (
        <>
            <View style={styles.np_status_container}>
                <View style={styles.np_status_badge_box}>
                    <PulseButton
                        {...{
                            value: formatText(
                                supportDetailsData?.status ?? '--',
                            ),
                            color: getStatusColor(
                                supportDetailsData?.status ?? '--',
                            ),
                        }}
                    />
                </View>
                <Text style={styles.np_status_date}>
                    {formatDate(
                        supportDetailsData?.updatedAt,
                        'Do MMM YYYY hh:mm A',
                    )}
                </Text>
            </View>
            <InfoBox
                {...{
                    title: 'Agent Remarks',
                    value: supportDetailsData?.adminRemarks ?? '--',
                }}
            />

            <View style={styles.np_info_container}>
                <View style={styles.np_header_box}>
                    <View style={styles.np_heading_accent} />
                    <View>
                        <Text style={styles.np_header_text}>
                            Issue Information
                        </Text>
                        <Text style={styles.np_header_caption}>
                            Request category and description
                        </Text>
                    </View>
                </View>
                <View style={styles.np_wrapper_info_box}>
                    <InfoBox
                        {...{
                            title: 'Category',
                            value:
                                supportDetailsData?.category?.toLocaleLowerCase() ??
                                '--',
                        }}
                    />
                    <InfoBox
                        {...{
                            title: 'Sub Category',
                            value:
                                formatText(supportDetailsData?.subCategory) ??
                                '--',
                        }}
                    />
                </View>
                <InfoBox
                    {...{
                        title: 'Description',
                        value: supportDetailsData?.message ?? '--',
                    }}
                />
            </View>
        </>
    );
};

export default SupportDetails;
