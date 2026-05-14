/**React Imports */
import {
    ActivityIndicator,
    BackHandler,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useEffect, useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { colors, IconProps, ms } from '../../../../theme';
import { DocumentData, DocumentDataType, userInfo } from '../helper';
import TermsAndConditions from '../../../../components/modal-content/terms-and-conditions/TermsAndConditions';
import {
    useGetSingleDocument,
    useGetUserDocuments,
    useGetUserInformation,
} from '../../../../viewmodels/auth-viewmodels/registerViewmodels';
import { useUserProfile } from '../../../../context/user-profile-context/UserProfileContext';
import { UserReviewResponse } from '../../../../models/auth-models/registerModal';

/**Components */
import ImageBox from '../../../../components/image-box/ImageBox';
import ActionModal from '../../../../components/action-modal/ActionModal';
import PreviewImageBox from '../../../../components/modal-content/preview-image-box/PreviewImageBox';
import Button from '../../../../components/button/Button';
import StatusButton from '../../../../components/status-button/StatusButton';

/*Icons*/
import EyeIcon from '@svgs/eye.svg';

interface DocumentReviewProps {
    prevStep: () => void;
}

interface extendedReviewData extends UserReviewResponse {
    fullName: string;
    phone: string;
    email: string;
}

/*Main export*/
const DocumentReview: React.FC<DocumentReviewProps> = ({ prevStep }) => {
    const [isDocumentReviewModal, setIsDocumentReviewModal] =
        useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');
    const [selectedItem, setSelectedItem] = useState<DocumentDataType | null>(
        null,
    );
    const [documentId, setDocumentId] = useState<string | null>(null);

    const { user, clearUser } = useUserProfile();
    const { data: userResponseData } = useGetUserInformation(
        user?.userId ?? '',
    );
    const { data: uplodedDocumentsData } = useGetUserDocuments(
        user?.userId ?? '',
    );
    const { data: singleDocumentData, isPending } = useGetSingleDocument(
        documentId ?? '',
    );

    const onModalClose = () => {
        setIsDocumentReviewModal(false);
        setModalType('');
    };

    const openModal = (
        item: DocumentDataType | null,
        type: string,
        Id: string | null,
    ) => {
        setDocumentId(Id);
        setSelectedItem(item);
        setModalType(type);
        setIsDocumentReviewModal(true);
    };

    const extractArratDocument =
        uplodedDocumentsData?.documents?.map((item) => ({
            fileName: item.originalFilename,
            documentId: item.documentId,
            documentType: item?.documentType,
        })) ?? [];

    useEffect(() => {
        const backAction = () => {
            clearUser();
            return false; // allow default back action
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );

        return () => backHandler.remove();
    }, [clearUser]);

    return (
        <View style={{ marginTop: ms(25) }}>
            <View style={styles.np_review_header_info}>
                <Text style={styles.np_review_header_title}>
                    Personal Information
                </Text>
            </View>
            <View style={styles.np_document_review}>
                <View style={styles.np_document_view}>
                    {userResponseData &&
                        userInfo(userResponseData as extendedReviewData)?.map(
                            (item, index) => {
                                const Icon = item.icon;
                                return (
                                    <View
                                        key={index}
                                        style={styles.np_info_box}
                                    >
                                        <View style={styles.np_icon_box}>
                                            <Icon
                                                {...IconProps(12)}
                                                fill={
                                                    colors.np_secondary + 'B3'
                                                }
                                            />
                                        </View>
                                        <Text style={styles.np_info_text}>
                                            {item?.value}
                                        </Text>
                                    </View>
                                );
                            },
                        )}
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
                        value={
                            userResponseData?.role.toLocaleLowerCase() ?? 'N/A'
                        }
                    />
                    <UserInfoBox
                        label={'PAN Card'}
                        value={userResponseData?.panNumber ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'Aadhar Card'}
                        value={userResponseData?.adharNumber ?? 'N/A'}
                    />
                </View>
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox
                        label={'PIN Code'}
                        value={userResponseData?.pincode ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'State'}
                        value={userResponseData?.state ?? 'N/A'}
                    />
                    <UserInfoBox
                        label={'District'}
                        value={userResponseData?.city ?? 'N/A'}
                    />
                </View>
                <UserInfoBox
                    label={'Address'}
                    value={userResponseData?.fullAddress ?? 'N/A'}
                />
            </View>
            <View style={{ marginTop: ms(20) }}>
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
                                    openModal(item, 'review', item.documentId)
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
                                        openModal(
                                            item,
                                            'review',
                                            item.documentId,
                                        )
                                    }
                                >
                                    {isPending &&
                                    documentId === item?.documentId ? (
                                        <ActivityIndicator
                                            size={ms(12)}
                                            color={colors.np_primary}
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
            <View style={styles.np_info_footer_box}>
                <View style={styles.np_info_circle} />
                <View style={styles.np_info_text_box}>
                    <Text style={styles.np_info_footer_text}>
                        Need to make changes?
                        <Text style={styles.np_info_footer_sub_text}>
                            {' '}
                            {''}
                            if you need to update any details,please{' '}
                            <Text
                                style={[
                                    styles.np_info_footer_text,
                                    {
                                        textDecorationLine: 'underline',
                                        textDecorationColor: colors.np_primary,
                                    },
                                ]}
                            >
                                go back
                            </Text>{' '}
                            to previous step.
                        </Text>
                    </Text>
                </View>
            </View>
            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Submit',
                        onPress: () => openModal(null, 'terms', null),
                        loading: false,
                        disabled: false,
                    }}
                />
                <StatusButton
                    {...{
                        onPress: prevStep,
                        Color: colors.np_primary + '12',
                        textColor: colors.np_secondary,
                        text: 'Go Back',
                    }}
                />
            </View>

            <ActionModal
                {...{
                    isModalVisible: isDocumentReviewModal,
                    setIsModalVisible: setIsDocumentReviewModal,
                    header:
                        modalType === 'review'
                            ? selectedItem?.lable
                            : 'declaration preview',
                    onCloseModal: onModalClose,
                    isModalCenter: true,
                }}
            >
                <View style={styles.np_modal_content}>
                    {modalType === 'review' ? (
                        <PreviewImageBox
                            {...{
                                image: singleDocumentData,
                                mode:
                                    selectedItem?.reviewImage === 15
                                        ? 'contain'
                                        : 'cover',
                            }}
                        />
                    ) : (
                        <TermsAndConditions
                            {...{
                                setIsDocumentReviewModal,
                            }}
                        />
                    )}
                </View>
            </ActionModal>
        </View>
    );
};

export default DocumentReview;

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
