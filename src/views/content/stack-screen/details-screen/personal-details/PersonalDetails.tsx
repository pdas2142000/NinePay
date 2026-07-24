/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

/**Local Imports */
import { extendedReviewData } from '@models/auth-models/documentReview.model';
import { DetailsScreenStyles as styles } from '../styles';
import { IconProps, colors, ms } from '../../../../../theme';
import { formatText } from '../../../../../utils';
import { PersonalDetailsProps } from '@models/content-models/details/details.model';

/**Components */
import ImageBox from '@comp/image-box/ImageBox';
import Spinner from '@comp/spinner/Spinner';

/**Icon */
import EyeIcon from '@svgs/eye.svg';
import { DocumentData, userInfo } from '../helper';
import ListHeader from '@comp/list-header/ListHeader';

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
    userResponseData,
    isPending,
    openModal,
    extractArratDocument,
    documentId,
}) => {
    const Data = userResponseData as extendedReviewData;

    return (
        <>
            <ListHeader
                {...{
                    title: 'Personal Information:',
                }}
            />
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
                    <UserInfoBox
                        label={'Address'}
                        value={formatText(Data?.fullAddress) ?? 'N/A'}
                    />
                    {Data?.dateOfBirth && (
                        <UserInfoBox
                            label={'Date of Birth'}
                            value={formatText(Data?.dateOfBirth) ?? 'N/A'}
                        />
                    )}
                    {Data?.gender && (
                        <UserInfoBox
                            label={'Gender'}
                            value={Data?.gender === 'M' ? 'Male' : 'Female'}
                        />
                    )}
                </View>
            </View>
            <View style={{ marginTop: ms(20), marginBottom: ms(10) }}>
                <ListHeader
                    {...{
                        title: 'Document Information:',
                    }}
                />
                <View style={[styles.np_document_review]}>
                    {DocumentData(extractArratDocument)?.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={styles.np_document_image_container}
                                activeOpacity={0.8}
                                onPress={() =>
                                    item?.documentId &&
                                    openModal(item, item.documentId)
                                }
                            >
                                <View style={styles.np_document_info_box}>
                                    <View style={styles.np_logo_box}>
                                        <ImageBox
                                            {...{
                                                source: item?.image,
                                                resizeMode: 'contain',
                                            }}
                                        />
                                    </View>
                                    <View>
                                        <Text style={[styles.np_info_text]}>
                                            {item?.lable}
                                        </Text>
                                        <Text style={styles.np_info_label}>
                                            Uploaded Document
                                        </Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.np_preview_box}
                                    onPress={() =>
                                        item?.documentId &&
                                        openModal(item, item.documentId)
                                    }
                                >
                                    {isPending &&
                                    documentId === item?.documentId ? (
                                        <Spinner
                                            {...{
                                                size: 20,
                                            }}
                                        />
                                    ) : (
                                        <EyeIcon
                                            {...IconProps(18)}
                                            fill={colors.np_secondary + 'B3'}
                                        />
                                    )}
                                </TouchableOpacity>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        </>
    );
};

export default PersonalDetails;

const UserInfoBox: React.FC<{ label: string; value: string }> = ({
    label,
    value,
}) => {
    return (
        <View style={styles.np_user_info_box}>
            <Text style={styles.np_info_label}>{label}</Text>
            <Text style={[styles.np_info_text]}>{value}</Text>
        </View>
    );
};
