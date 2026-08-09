import { View, Text } from 'react-native';
import React from 'react';
import { IssueInfoBoxProps } from '@features/retailer/stack-screen/track-request-single-screen/model/trackRequestDetails.model';
import { InfoBoxStyles as styles } from './styles';

const InfoBox: React.FC<IssueInfoBoxProps> = ({ title, value }) => {
    return (
        <View style={styles.np_info_wrapper}>
            <View style={styles.np_info_inner}>
                <Text style={styles.np_info_label}>{title}</Text>
            </View>
            <View style={styles.np_info_box}>
                <Text style={styles.np_info_value}>{value}</Text>
            </View>
        </View>
    );
};

export default InfoBox;
