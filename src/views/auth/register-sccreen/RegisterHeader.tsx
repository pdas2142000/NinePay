/**React Imports */
import React from 'react';
import { View, Text } from 'react-native';

/*Local Import*/
import { RegisterScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../theme';

/*Icons*/
import PersonalInfoIcon from '@svgs/personal_info.svg';
import DocumentsIcon from '@svgs/document.svg';
import ReviewIcon from '@svgs/review.svg';

/*Types*/
interface StepIndicatorProps {
    currentStep: number;
}

/*Main export*/
const RegisterHeader: React.FC<StepIndicatorProps> = ({ currentStep }) => {
    const steps = [
        { label: 'Personal Details' },
        { label: 'Documetns' },
        { label: 'Review' },
    ];
    return (
        <View style={styles.np_stepper_wrapper}>
            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

                return (
                    <React.Fragment key={index}>
                        {/* Step Circle and Label */}
                        <View style={styles.np_step_container}>
                            <View
                                style={[
                                    styles.np_circle,
                                    isActive || isCompleted
                                        ? styles.np_active_circle
                                        : styles.np_inactive_circle,
                                ]}
                            >
                                {stepNumber === 1 ? (
                                    <PersonalInfoIcon
                                        {...IconProps(18)}
                                        fill={colors.np_white}
                                    />
                                ) : stepNumber === 2 ? (
                                    <DocumentsIcon
                                        {...IconProps(18)}
                                        fill={colors.np_white}
                                    />
                                ) : (
                                    <ReviewIcon
                                        {...IconProps(18)}
                                        fill={colors.np_white}
                                    />
                                )}
                            </View>
                            <Text
                                style={[
                                    styles.np_label,
                                    isActive || isCompleted
                                        ? styles.np_active_label
                                        : styles.np_inactive_label,
                                ]}
                            >
                                {step.label}
                            </Text>
                        </View>

                        {/* Connector Line (don't show after last step) */}
                        {index < steps.length - 1 && (
                            <View
                                style={[
                                    styles.np_line,
                                    isCompleted && styles.np_active_line,
                                ]}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </View>
    );
};

export default RegisterHeader;
