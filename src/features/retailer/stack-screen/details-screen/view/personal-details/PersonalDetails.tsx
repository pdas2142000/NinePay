/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Imports */
import { extendedReviewData } from '../../model/documentReview.model';
import { DetailsScreenStyles as styles } from '../styles';
import { IconProps, colors, ms } from '@theme';
import { dateFormatter, formatText } from '@utils';
import { PersonalDetailsProps } from '../../model/details.model';

/**Icon */
import { userInfo } from '../helper';

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
    userResponseData,
}) => {
    const Data = userResponseData as extendedReviewData;

    return (
        <>
            <View style={styles.np_section_heading}>
                <View style={styles.np_heading_accent} />
                <View>
                    <Text style={styles.np_section_title}>
                        Personal Information
                    </Text>
                    <Text style={styles.np_section_caption}>
                        Your registered account details
                    </Text>
                </View>
            </View>
            <View style={styles.np_document_review}>
                <View style={styles.np_document_view}>
                    {userResponseData &&
                        userInfo(Data as any)?.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <View key={index} style={styles.np_info_box}>
                                    <View style={styles.np_icon_box}>
                                        <Icon
                                            {...IconProps(12)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    </View>
                                    <Text style={styles.np_info_text}>
                                        {item?.value}
                                    </Text>
                                </View>
                            );
                        })}
                </View>
            </View>
            <View
                style={[
                    styles.np_document_review,
                    { marginTop: ms(15), gap: ms(10) },
                ]}
            >
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox
                        label={'Role'}
                        value={formatText(Data?.role) ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'PAN Card'}
                        value={Data?.panNumber ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'Aadhar Card'}
                        value={Data?.aadhaarNumber ?? 'N/A'}
                    />
                </View>
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox
                        label={'PIN Code'}
                        value={Data?.pincode ?? 'N/A'}
                    />
                    <UserInfoBox label={'State'} value={Data?.state ?? 'N/A'} />
                    <UserInfoBox
                        label={'District'}
                        value={formatText(Data?.city) ?? 'N/A'}
                    />
                </View>
                <View style={styles.np_document_review_body_info}>
                    {Data?.displayId && (
                        <UserInfoBox
                            label={'ID'}
                            value={Data?.displayId ?? 'N/A'}
                        />
                    )}
                    {Data?.dateOfBirth && (
                        <UserInfoBox
                            label={'Date of Birth'}
                            value={
                                dateFormatter(
                                    Data?.dateOfBirth,
                                    'Do MMM YYYY',
                                ) ?? 'N/A'
                            }
                        />
                    )}
                    {Data?.gender && (
                        <UserInfoBox
                            label={'Gender'}
                            value={Data?.gender === 'M' ? 'Male' : 'Female'}
                        />
                    )}
                </View>
                <UserInfoBox
                    label={'Address'}
                    value={formatText(Data?.fullAddress) ?? 'N/A'}
                    multiline
                />
            </View>
        </>
    );
};

export default PersonalDetails;

const UserInfoBox: React.FC<{
    label: string;
    value: string;
    multiline?: boolean;
}> = ({ label, value, multiline = false }) => {
    return (
        <View style={styles.np_user_info_box}>
            <View style={styles.np_info_label_row}>
                <View style={styles.np_info_label_dot} />
                <Text style={styles.np_info_label}>{label}</Text>
            </View>
            <Text
                style={styles.np_info_text}
                numberOfLines={multiline ? undefined : 1}
                adjustsFontSizeToFit={!multiline}
                minimumFontScale={0.72}
            >
                {value}
            </Text>
        </View>
    );
};
