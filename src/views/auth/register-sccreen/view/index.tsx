/**React Imports */
import { View, Text, TouchableOpacity } from 'react-native';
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

/**Components */
import Button from '@comp/button/Button';
import { InputForm } from '@formsField/index';
import ActionModal from '@comp/action-modal/ActionModal';
import { formatText } from '../../../../utils';
import OtpInfoContainer from '@comp/otp-info-container';
import { OtpBuilder } from '@formsCore/form-builders';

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
        verifyModal,
        verifyType,
        setVerifyModal,
        getOtpMessage,
        otpControl,
        onSubmitOtp,

        isResendDisabled,
        handleResendOtp,
        timer,
        // isResendPending,
        isSuccess,
        getVerificationSuccessMessage,
        isLoading,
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
                        {step === 'SET_ROLE'
                            ? RegisterRoleBuilder(roleControl).map(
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
                              )
                            : VerificationFieldsBuilder(
                                  verificationControl,
                              ).map((item: any, index: number) => {
                                  if (item.type === 'text') {
                                      return (
                                          <InputForm
                                              key={index}
                                              {...item}
                                              openVerifyModal={() =>
                                                  openVerifyModal(item.name)
                                              }
                                          />
                                      );
                                  }
                                  return null;
                              })}
                    </View>
                    <Button
                        {...{
                            title: buttonText,
                            onPress: onSubmit,
                        }}
                    />
                </View>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: verifyModal,
                    setIsModalVisible: setVerifyModal,
                    header: `Verify your ${formatText(verifyType ?? '')}`,
                    onCloseModal: () => setVerifyModal(false),
                    isModalCenter: false,
                    isShowCloseButton: true,
                }}
            >
                <OtpInfoContainer
                    {...{
                        isOtpLoading: isLoading,
                        otpTitle: getOtpMessage(verifyType),
                        loaderText:
                            'Your OTP is on its way. It usually arrives within 30 seconds.',
                        isVerifySuccess: isSuccess,
                        successMessage:
                            getVerificationSuccessMessage(verifyType),
                    }}
                >
                    {OtpBuilder(otpControl).map((item, index) => {
                        if (item.type === 'text') {
                            return <InputForm key={index} {...item} />;
                        }
                    })}
                    <View style={styles.np_resend_box}>
                        <Text style={styles.np_resend_text}>
                            Don't receive OTP?
                        </Text>
                        {isResendDisabled ? (
                            <Text style={styles.np_resend_text_link}>
                                Resend in {timer}s
                            </Text>
                        ) : (
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={handleResendOtp}
                            >
                                <Text style={styles.np_resend_text_link}>
                                    {/* {isResendPending
                                        ? 'Loading...'
                                        : 'Resend OTP'} */}
                                    Resend OTP
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    <Button
                        {...{
                            title: 'Verify',
                            onPress: onSubmitOtp,
                            loading: false,
                            disabled: false,
                        }}
                    />
                </OtpInfoContainer>
            </ActionModal>
        </>
    );
};

export default RegisterScreen;
