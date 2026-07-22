import { View, Text } from 'react-native';
import React from 'react';
import InfoBox from '@comp/info-box';
import { formatDate, formatText } from '../../../../utils';
import CategoryIcon from '@svgs/category.svg';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import { SingleTicketDetailsResponse } from '@models/content-models/track-request/TrackRequestSingle.model';
import PluseButton from '@comp/pluse-button/PluseButton';

interface SupportDetailsProps {
    supportDetailsData: SingleTicketDetailsResponse;
    getStatusColor: (status: string) => string;
}

const SupportDetails: React.FC<SupportDetailsProps> = ({
    supportDetailsData,
    getStatusColor,
}) => {
    return (
        <>
            <View style={styles.np_status_container}>
                <View style={{ alignSelf: 'flex-start' }}>
                    <PluseButton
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
                    <CategoryIcon {...IconProps(15)} fill={colors.np_primary} />
                    <Text style={styles.np_header_text}>Issue Information</Text>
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
