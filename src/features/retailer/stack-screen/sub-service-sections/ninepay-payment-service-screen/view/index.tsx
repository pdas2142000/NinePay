import React from 'react';
import ActionModal from '@comp/action-modal';
import ActionInfo from '@comp/action-info';
import EmployeeDetails from './steps/EmployeeDetails';
import { Text, View } from 'react-native';
import { ContentLayout } from '@layout';
import NoticeCard from '@comp/notice-card';
import { IconProps } from '@theme';
import useNinepayPaymentServiceViewModel from '../viewmodel/useNinepayPaymentServiceViewModel';
import { NinepayPaymentServiceScreenStyles as styles } from './styles';
import SetDenomination from './steps/SetDenomination';
import Review from './steps/Review';
import Verification from './steps/Verification';

const NinepayPaymentServiceScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        displayName,
        serviceIcon,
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
                {step === 1 && <EmployeeDetails />}
                {step === 2 && <SetDenomination />}
                {step === 3 && <Review />}
                {step === 4 && <Verification />}
            </ContentLayout>
            <ActionModal
                isModalVisible={showExitModal}
                setIsModalVisible={setShowExitModal}
                header="Leave this process?"
                isModalCenter
                onCloseModal={() => setShowExitModal(false)}
            >
                <ActionInfo
                    setIsCloseModal={setShowExitModal}
                    onClick={onConfirmExit}
                    btnText="Yes, Exit"
                    description="Your entered employee and payment details will be cleared if you exit now."
                    type="logout"
                />
            </ActionModal>
        </>
    );
};

export default NinepayPaymentServiceScreen;
