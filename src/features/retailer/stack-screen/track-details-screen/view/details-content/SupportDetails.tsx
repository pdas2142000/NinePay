/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { formatDate, formatText } from '@utils';
import { SupportDetailsProps } from '../../model/trackDetails.model';

/**Components */
import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';

/**Styles */
import { TrackDetailsScreenStyles as styles } from '../styles';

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
                <SectionHeader
                    title="Issue Information"
                    subtitle="Request category and description"
                    style={styles.np_header_box}
                />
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
