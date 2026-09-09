import React from 'react';
import ActionModal from '@comp/action-modal';
import PaymentSteps from './steps/PaymentSteps';
import EmployeeDetails from './steps/EmployeeDetails';
import { Text, View } from 'react-native';
import Button from '@comp/button';
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';
import { IconProps } from '@theme';
import useNinepayPaymentServiceViewModel from '../viewmodel/useNinepayPaymentServiceViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from './styles';

const NinepayPaymentServiceScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        displayName,
        serviceIcon,
        onContinue,
        step,
        screenName,
        showExitModal,
        setShowExitModal,
        onBack,
        onConfirmExit,
    } = useNinepayPaymentServiceViewModel();
    const ServiceIcon = serviceIcon.icon;

    return (
        <>
            <ContentLayout
                screenName={screenName}
                isScreenBack
                isNestedBack
                nestedBackHandler={onBack}
                scrollY={scrollY}
                onScroll={onScroll}
                scrollRef={scrollRef}
                contentStyle={styles.np_container}
            >
                <NoticeCard
                    title={displayName}
                    description="Make a payment for your selected service."
                    icon={
                        ServiceIcon ? (
                            <ServiceIcon
                                {...IconProps(serviceIcon.iconSize ?? 24)}
                                {...(serviceIcon.iconColor
                                    ? { fill: serviceIcon.iconColor }
                                    : {})}
                            />
                        ) : (
                            <Text>{serviceIcon.iconText}</Text>
                        )
                    }
                    footer={
                        <View style={styles.np_step_content}>
                            <View style={styles.np_step_badge}>
                                <Text style={styles.np_step_label}>
                                    Step {step} of 4
                                </Text>
                            </View>
                            <View
                                style={styles.np_step_progress}
                                accessible
                                accessibilityRole="progressbar"
                                accessibilityValue={{
                                    min: 1,
                                    max: 4,
                                    now: step,
                                }}
                                accessibilityLabel="Payment progress"
                            >
                                {[1, 2, 3, 4].map((item) => (
                                    <View
                                        key={item}
                                        style={[
                                            styles.np_step_segment,
                                            item <= step &&
                                                styles.np_step_segment_active,
                                        ]}
                                    />
                                ))}
                            </View>
                        </View>
                    }
                />
                {step === 1 ? <EmployeeDetails /> : <PaymentSteps />}
            </ContentLayout>
            <View style={styles.np_footer}>
                <Button
                    title={step === 4 ? 'Verification Pending' : 'Continue'}
                    onPress={onContinue}
                    disabled={step === 4}
                    topMargin={0}
                />
            </View>
            <ActionModal
                isModalVisible={showExitModal}
                setIsModalVisible={setShowExitModal}
                header="Leave Payment Service?"
                isModalCenter
                onCloseModal={() => setShowExitModal(false)}
            >
                <View style={styles.np_exit_content}>
                    <Text style={styles.np_exit_message}>
                        Going back will clear all employee and payment details
                        entered in this flow. Do you want to leave?
                    </Text>
                    <Button
                        title="Yes, Clear and Go Back"
                        onPress={onConfirmExit}
                        topMargin={0}
                    />
                    <Button
                        title="No, Stay Here"
                        onPress={() => setShowExitModal(false)}
                        topMargin={0}
                    />
                </View>
            </ActionModal>
        </>
    );
};

export default NinepayPaymentServiceScreen;
