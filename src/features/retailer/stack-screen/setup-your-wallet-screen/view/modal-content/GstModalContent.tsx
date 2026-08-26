/** React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/** Libraries */
import { Control } from 'react-hook-form';

/** Local Imports */
import { BusinessGstBuilder } from '../../builder/business-details.builder';
import { SetupYourWalletFormValue } from '../../model/setupYourWallet.model';

/** Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';
import SectionHeader from '@comp/section-header';
import ToggleSwitch from '@comp/toggle-switch';

/** Styles */
import { colors } from '@theme';
import { SetupYourWalletStyles as styles } from '../styles';

interface GstModalContentProps {
    control: Control<SetupYourWalletFormValue>;
    isActive: boolean;
    onToggle: (value: boolean) => void;
    onVerify: () => void;
    onReview: () => void;
    isVerified: boolean;
    isVerifying: boolean;
}

const GstModalContent: React.FC<GstModalContentProps> = ({
    control,
    isActive,
    onToggle,
    onVerify,
    onReview,
    isVerified,
    isVerifying,
}) => (
    <View style={styles.np_preview_container}>
        <SectionHeader
            title="GST Registration"
            subtitle="Confirm your GST registration status"
        />
        <View style={styles.np_toggle_container}>
            <Text style={styles.np_toggle_text}>
                Do you have a GST registration?
            </Text>
            <ToggleSwitch
                isActive={isActive}
                onToggle={onToggle}
                nagativeText="No"
                positiveText="Yes"
                toggleColor={colors.np_primary}
            />
        </View>
        {isActive &&
            BusinessGstBuilder(control).map((item) => (
                <InputForm
                    {...item}
                    key={item.name}
                    openVerifyModal={onVerify}
                    isLoading={isVerifying}
                    isVerified={isVerified}
                />
            ))}
        <Button
            title="Review Details"
            onPress={onReview}
            disabled={isVerifying || (isActive && !isVerified)}
        />
    </View>
);

export default GstModalContent;
