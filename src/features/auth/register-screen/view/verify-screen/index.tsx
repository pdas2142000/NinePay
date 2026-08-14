/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Icons */
import ShieldIcon from '@assets/svgs/shield-check.svg';

/**Local Import */
import { VerificationFieldsBuilder } from '../../builder/register.builder';
import useVerifyViewModel from '../../viewmodel/useVerifyViewModel';
import useTermsAndConditionViewModel from '../../viewmodel/useTermsAndConditionViewModel';

/**Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';
import ActionModal from '@comp/action-modal';
import { ContentLayout } from '@layout';
import TermsAndConditions from '../terms-and-conditions/TermsAndConditions';

/**Styles */
import { VerifyScreenstyles as styles } from './styles';
import { colors } from '@theme';
import IntroBanner from '@comp/intro-banner';
import NoticeCard from '@comp/notice-card';
import { IconProps } from '@theme';

/**Main Export */
const VerifyScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        verificationControl,
        clickVerifyBtn,
        FinalSubmit,
        isFieldLoading,
        isFieldVerified,
        isVerificationPending,
        setTermModel,
        termModel,
    } = useVerifyViewModel();
    const termsAndConditions = useTermsAndConditionViewModel();

    return (
        <ContentLayout
            {...{
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                isScreenBack: true,
                contentStyle: styles.np_container,
                navBackType: 'VERIFY_FILED',
            }}
        >
            <View style={styles.np_container_wrapper}>
                <IntroBanner
                    title="Verify Personal Information"
                    description="Verify your details to keep your NinePay account safe and secure."
                    icon={
                        <ShieldIcon {...IconProps(21)} fill={colors.np_white} />
                    }
                />
                <View style={styles.np_form_wrapper}>
                    {VerificationFieldsBuilder(verificationControl).map(
                        (item, index) => {
                            if (item.type === 'text') {
                                return (
                                    <InputForm
                                        key={index}
                                        {...item}
                                        openVerifyModal={() =>
                                            clickVerifyBtn(item.name)
                                        }
                                        isLoading={isFieldLoading(item.name)}
                                        isVerified={isFieldVerified(item.name)}
                                        isDisabled={isVerificationPending}
                                    />
                                );
                            }
                            return null;
                        },
                    )}
                </View>
                <NoticeCard
                    title="Your data stays private"
                    description="Your information is protected and is never shared without permission."
                    icon={
                        <ShieldIcon
                            {...IconProps(17)}
                            fill={colors.np_primary}
                        />
                    }
                    style={styles.np_privacy_notice}
                />
                <Button
                    {...{
                        title: 'Continue',
                        onPress: FinalSubmit,
                        topMargin: 16,
                    }}
                />
            </View>
            <ActionModal
                {...{
                    isModalVisible: termModel,
                    setIsModalVisible: setTermModel,
                    header: 'Terms & Conditions',
                    onCloseModal: () => setTermModel(false),
                    isModalCenter: true,
                }}
            >
                <TermsAndConditions {...termsAndConditions} />
            </ActionModal>
        </ContentLayout>
    );
};

export default VerifyScreen;
