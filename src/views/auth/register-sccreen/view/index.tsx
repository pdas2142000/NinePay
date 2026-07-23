/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import ContentLayout from '@layout/content-layout/ContentLayout';

/**Local Import */
import useRegistrationViewModel from '../viewmodel/useRegistrationViewModel';
import { RegisterScreenStyles as styles } from './styles';
import DropdownForm from '@formsField/dropdown-form/DropdownForm';
import {
    RegisterRoleBuilder,
    VerificationFieldsBuilder,
} from '../RegisterBuilder';
import { OtpBuilder } from '@formsCore/form-builders';
import { InputForm } from '@formsField/index';
import { formatText } from '../../../../utils';

/**Components */
import Button from '@comp/button/Button';
import ActionModal from '@comp/action-modal/ActionModal';
import OtpInfoContent from '../../../../components/modal-content/otp-info-content';
import ImageBox from '@comp/image-box/ImageBox';
import PanVerifyContent from '../../../../components/modal-content/pan-verify-content';
import TermsAndConditions from '../../../../components/modal-content/terms-and-conditions/TermsAndConditions';

/**Mian Export */
const RegisterScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        onSubmit,
        header,
        subHeader,
        step,
        buttonText,
        roleControl,
        verificationControl,
        openVerifyModal,
        closeModel,
        verifyModal,
        verifyType,
        setVerifyModal,
        getOtpMessage,
        otpControl,
        onSubmitOtp,
        getVerificationSuccessMessage,
        newUserId,

        //api response
        isRequestSend,
        isVerificationOtpPending,
        verified,
        isPanPending,
        termModel,
        setTermModel,
        isNewUserPending,

        panNumber
    } = useRegistrationViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    isScreenBack: true,
                    contentStyle: styles.np_container,
                }}
            >
                <View style={styles.np_container_wrapper}>
                    <View style={styles.np_content_header}>
                        <Text style={styles.np_header_text}>{header}</Text>
                        <Text style={styles.np_sub_header_text}>
                            {subHeader}
                        </Text>
                    </View>
                    <View style={styles.np_form_wrapper}>
                        {step === 'SET_ROLE' ? (
                            <>
                                {RegisterRoleBuilder(roleControl).map(
                                    (item: any, index: number) => {
                                        if (item.type === 'dropdown') {
                                            return (
                                                <DropdownForm
                                                    key={index}
                                                    {...item}
                                                />
                                            );
                                        }

                                        return null;
                                    },
                                )}
                                <View style={styles.np_image_box}>
                                    <ImageBox
                                        {...{
                                            source: require('@images/role.jpg'),
                                            resizeMode: 'cover',
                                        }}
                                    />
                                </View>
                                <View style={styles.np_text_box}>
                                    <Text
                                        style={[
                                            styles.np_header_text,
                                            styles.np_text,
                                        ]}
                                    >
                                        Select your role to get started
                                    </Text>
                                    <Text
                                        style={[
                                            styles.np_sub_header_text,
                                            styles.np_text,
                                        ]}
                                    >
                                        This help us personalize your experience
                                        {'\n'} and show you the right options.
                                    </Text>
                                </View>
                            </>
                        ) : (
                            VerificationFieldsBuilder(verificationControl).map(
                                (item, index) => {
                                    if (item.type === 'text') {
                                        return (
                                            <InputForm
                                                key={index}
                                                {...item}
                                                openVerifyModal={() =>
                                                    openVerifyModal(item.name)
                                                }
                                                isLoading={
                                                    verifyType === item.name &&
                                                    isRequestSend
                                                }
                                            />
                                        );
                                    }
                                    return null;
                                },
                            )
                        )}
                    </View>
                    <Button
                        {...{
                            title: buttonText,
                            onPress: onSubmit,
                            loading: step === 'VERIFY' && isNewUserPending,
                            disabled: step === 'VERIFY' && isNewUserPending,
                        }}
                    />
                </View>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: verifyModal,
                    setIsModalVisible: setVerifyModal,
                    header: `Verify your ${formatText(verifyType ?? '')}`,
                    onCloseModal: closeModel,
                    isModalCenter: false,
                    isShowCloseButton: true,
                }}
            >
                {verifyType === 'pan_number' ? (
                    <PanVerifyContent
                        {...{
                            isPanVerifyLoading: isPanPending,
                            setVerifyModal,
                            panNumber
                        }}
                    />
                ) : (
                    <OtpInfoContent
                        {...{
                            isOtpLoading: isRequestSend,
                            otpTitle: getOtpMessage(verifyType),
                            loaderText:
                                'Your OTP is on its way. It usually arrives within 30 seconds.',
                            isVerifySuccess: verifyType
                                ? verified[verifyType]
                                : false,
                            successMessage:
                                getVerificationSuccessMessage(verifyType),
                        }}
                    >
                        {OtpBuilder(otpControl, verifyType ?? '').map(
                            (item, index) => {
                                if (item.type === 'text') {
                                    return <InputForm key={index} {...item} />;
                                }
                            },
                        )}
                        <Button
                            {...{
                                title: 'Verify',
                                onPress: onSubmitOtp,
                                loading: isVerificationOtpPending,
                                disabled: isVerificationOtpPending,
                            }}
                        />
                    </OtpInfoContent>
                )}
            </ActionModal>
            <ActionModal
                {...{
                    isModalVisible: termModel,
                    setIsModalVisible: setTermModel,
                    header: 'Terms & Conditions',
                    onCloseModal: () => setTermModel(false),
                    isModalCenter: true,
                }}
            >
                <TermsAndConditions
                    {...{
                        userId: newUserId,
                    }}
                />
            </ActionModal>
        </>
    );
};

export default RegisterScreen;
