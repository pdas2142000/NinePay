/**React Imports */
import {
    ImageSourcePropType,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { colors, IconProps, ms } from '../../../../theme';
import { DocumentData, userInfo } from '../helper';
import TermsAndConditions from '../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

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

/*Main export*/
const DocumentReview: React.FC<DocumentReviewProps> = ({ prevStep }) => {
    const [isDocumentReviewModal, setIsDocumentReviewModal] =
        useState<boolean>(false);
    const [modalType, setModalType] = useState<string>('');
    const [selectedItem, setSelectedItem] =
        useState<ImageSourcePropType | null>(null);

    const onModalClose = () => {
        setIsDocumentReviewModal(false);
        setModalType('');
    };

    const openModal = (item: ImageSourcePropType | null, type: string) => {
        setIsDocumentReviewModal(true);
        setSelectedItem(item);
        setModalType(type);
    };

    return (
        <View style={{ marginTop: ms(25) }}>
            <View style={styles.np_review_header_info}>
                <Text style={styles.np_review_header_title}>
                    Personal Information
                </Text>
            </View>
            <View style={styles.np_document_review}>
                <View style={styles.np_document_review_content}>
                    <View style={styles.np_profile_view}>
                        <ImageBox
                            {...{
                                source: require('@images/user.png'),
                                resizeMode: 'contain',
                            }}
                        />
                    </View>
                    <View style={styles.np_review_line} />
                    <View style={styles.np_document_view}>
                        {userInfo?.map((item, index) => {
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
            </View>
            <View
                style={[
                    styles.np_document_review,
                    { marginTop: ms(15), gap: ms(10) },
                ]}
            >
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox label={'Selected Role'} value={'Retalier'} />
                    <UserInfoBox label={'PAN Card'} value={'ABCDE1234F'} />
                    <UserInfoBox
                        label={'Aadhar Card'}
                        value={'12341234 1234'}
                    />
                </View>
                <View style={styles.np_document_review_body_info}>
                    <UserInfoBox label={'PIN Code'} value={'123456'} />
                    <UserInfoBox label={'State'} value={'Maharashtra'} />
                    <UserInfoBox label={'District'} value={'Pune'} />
                </View>
                <UserInfoBox
                    label={'Address'}
                    value={'Flat No. 302, Shree Residency, Baner Road'}
                />
            </View>
            <View style={{ marginTop: ms(20) }}>
                <View style={styles.np_review_header_info}>
                    <Text style={styles.np_review_header_title}>
                        Document Information
                    </Text>
                </View>
                <View style={[styles.np_document_review]}>
                    {DocumentData?.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={styles.np_document_image_container}
                                activeOpacity={0.8}
                                onPress={() =>
                                    openModal(item?.reviewImage, 'review')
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
                                        openModal(item?.reviewImage, 'review')
                                    }
                                >
                                    <EyeIcon
                                        {...IconProps(18)}
                                        fill={colors.np_secondary + 'B3'}
                                    />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
            <View style={styles.np_footer_wrapper}>
                <Button
                    {...{
                        title: 'Submit',
                        onPress: () => openModal(null, 'terms'),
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
                            ? 'Review Document'
                            : 'Terms & Conditions',
                    onCloseModal: onModalClose,
                    isModalCenter: true,
                }}
            >
                <View style={styles.np_modal_content}>
                    {modalType === 'review' ? (
                        <PreviewImageBox
                            {...{
                                image: selectedItem,
                                mode: 'cover',
                            }}
                        />
                    ) : (
                        <TermsAndConditions
                            {...{
                                closeModal: onModalClose,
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
