import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import {
    DocumentDataType,
    extendedReviewData,
    UserReviewResponse,
} from '@models/auth-models/documentReview.model';
import { DetailsScreenStyles as styles } from '../styles';
import { IconProps, colors, ms } from '../../../../../theme';
import { DocumentData, userInfo } from '@screens/auth/register-sccreen/helper';
import ImageBox from '@comp/image-box/ImageBox';
import Spinner from '@comp/spinner/Spinner';
import EyeIcon from '@svgs/eye.svg';

interface PersonalDetailsProps {
    userResponseData?: UserReviewResponse;
    isPending: boolean;
    openModal: (item: DocumentDataType | null, id: string | null) => void;
    extractArratDocument: any;
    documentId: string | null;
}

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
            <View style={styles.np_review_header_info}>
                <Text style={styles.np_review_header_title}>
                    Personal Information
                </Text>
            </View>
            <View style={styles.np_document_review}>
                <View style={styles.np_document_view}>
                    {userResponseData &&
                        userInfo(Data)?.map((item, index) => {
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
                        value={Data?.role.toLocaleLowerCase() ?? 'N/A'}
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
                        value={Data?.city ?? 'N/A'}
                    />
                </View>
                <UserInfoBox
                    label={'Address'}
                    value={Data?.fullAddress ?? 'N/A'}
                />
            </View>
            <View style={{ marginTop: ms(20), marginBottom: ms(10) }}>
                <View style={styles.np_review_header_info}>
                    <Text style={styles.np_review_header_title}>
                        Document Information
                    </Text>
                </View>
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
                                        <Text
                                            style={[
                                                styles.np_info_text,
                                                { textTransform: 'uppercase' },
                                            ]}
                                        >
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
