/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Components */
import InfoBox from '@comp/info-box';
import PulseButton from '@comp/pulse-button';
import SectionHeader from '@comp/section-header';

/**Local Imports */
import type { ComplaintDetailsProps } from '../../model/trackDetails.model';

/**Utils */
import { formatDate, formatText } from '@utils';

/**Styles */
import { TrackDetailsScreenStyles as styles } from '../styles';

const ComplaintDetails: React.FC<ComplaintDetailsProps> = ({
    complaintData,
    getStatusColor,
}) => (
    <>
        <View style={styles.np_status_container}>
            <View style={styles.np_status_badge_box}>
                <PulseButton
                    value={formatText(complaintData.status)}
                    color={getStatusColor(complaintData.status)}
                />
            </View>
            <Text style={styles.np_status_date}>
                {formatDate(complaintData.createdAt, 'Do MMM YYYY hh:mm A')}
            </Text>
        </View>

        <View style={styles.np_info_container}>
            <SectionHeader
                title="Complaint Information"
                subtitle="Complaint category and description"
                style={styles.np_header_box}
            />
            <InfoBox
                title="Complaint Type"
                value={formatText(complaintData.complaintType)}
            />
            <InfoBox
                title="Disposition"
                value={formatText(complaintData.disposition)}
            />
            <InfoBox title="Description" value={complaintData.description} />
        </View>

        <View style={styles.np_info_container}>
            <SectionHeader
                title="Reference Information"
                subtitle="Complaint and transaction identifiers"
                style={styles.np_header_box}
            />
            <InfoBox title="Request ID" value={complaintData.requestId} />
            <InfoBox title="Complaint ID" value={complaintData.complaintId} />
            <InfoBox
                title="Transaction Reference ID"
                value={complaintData.transactionReferenceId}
            />
        </View>

        <View style={styles.np_info_container}>
            <SectionHeader
                title="Response Information"
                subtitle="Complaint registration response"
                style={styles.np_header_box}
            />
            <InfoBox title="Assigned To" value={complaintData.assignedTo} />
            <InfoBox title="Response Code" value={complaintData.responseCode} />
            <InfoBox
                title="Response Reason"
                value={complaintData.responseReason}
            />
        </View>
    </>
);

export default ComplaintDetails;
