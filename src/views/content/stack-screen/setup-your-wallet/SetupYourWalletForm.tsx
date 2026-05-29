/**React Imports */
import { ActivityIndicator, Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import { InputForm } from '../../../../components/forms/fields';
import {
    BusinessAccountDetailsBuilder,
    BusinessAddressDetailsBuilder,
} from '../../../../components/forms/core/form-builders/businessDetailsBuilder';

/**Components */
import Button from '../../../../components/button/Button';
import ActionModal from '../../../../components/action-modal/ActionModal';
import AnimateView from '../../../../components/animate-view/AnimateView';
import ToggleSwitch from '../../../../components/toggle-switch/ToggleSwitch';
import { colors, IconProps, ms } from '../../../../theme';

import InfoIcon from '@svgs/info.svg';

/**Main Export */
const SetupYourWalletForm: React.FC<any> = ({
    control,
    handleSubmit,
    openModal,
    onSubmit,
    setShowWalletModal,
    showWalletModal,
    onWalletModalClose,
    walletData,
    isAddressLoading,
    currentAddress,
    isActive,
    setIsActive,
    isGstModal,
    setIsGstModal,
    isCorrectAddress,
    setIsCorrectAddress,
}) => {
    return (
        <View style={styles.np_form_container}>
            <View style={styles.np_note_container}>
                <View style={styles.np_info_container}>
                    <InfoIcon {...IconProps(13)} fill={colors.np_primary} />
                    <Text
                        style={[
                            styles.np_toggle_text,
                            { marginTop: ms(-2), lineHeight: ms(17) },
                        ]}
                    >
                        All fields marked with (*) are mandatory and must be
                        completed.
                    </Text>
                </View>
                <View style={styles.np_info_container}>
                    <InfoIcon {...IconProps(13)} fill={colors.np_primary} />
                    <Text
                        style={[
                            styles.np_toggle_text,
                            { marginTop: ms(-2), lineHeight: ms(17) },
                        ]}
                    >
                        Please make sure the address below matches your shop’s
                        current location.
                    </Text>
                </View>
            </View>
            <View style={styles.np_toggle_container}>
                <Text style={styles.np_toggle_text}>
                    Do you have a GST registration?
                </Text>
                <ToggleSwitch
                    {...{
                        isActive: isActive,
                        onToggle: setIsActive,
                        nagativeText: 'No',
                        positiveText: 'Yes',
                        toggleColor: colors.np_primary,
                    }}
                />
            </View>
            <View style={styles.np_toggle_container}>
                {isAddressLoading ? (
                    <View style={styles.np_loading_address}>
                        <ActivityIndicator
                            size={ms(15)}
                            color={colors.np_orange}
                        />
                        <Text style={styles.np_toggle_text}>
                            Fetching location...
                        </Text>
                    </View>
                ) : (
                    <Text style={styles.np_toggle_text}>{currentAddress}</Text>
                )}
                {!isAddressLoading && (
                    <ToggleSwitch
                        {...{
                            isActive: isCorrectAddress,
                            onToggle: setIsCorrectAddress,
                            nagativeText: 'No',
                            positiveText: 'Yes',
                            toggleColor: colors.np_primary,
                        }}
                    />
                )}
            </View>
            <View style={styles.np_input_container}>
                <Text style={[styles.np_toggle_text, styles.np_input_title]}>
                    Business Address Details:
                </Text>
                {BusinessAddressDetailsBuilder(control, isActive).map(
                    (item, index) => {
                        if (item.type === 'text') {
                            return (
                                <AnimateView
                                    key={index}
                                    translateY={20}
                                    opacityValue={1}
                                    initialScale={0.96}
                                    scale={1}
                                    duration={450}
                                    delay={index * 80} // stagger animation
                                >
                                    <InputForm {...item} />
                                </AnimateView>
                            );
                        }
                    },
                )}
            </View>
            <View style={styles.np_input_container}>
                <Text style={[styles.np_toggle_text, styles.np_input_title]}>
                    Business Account Details:
                </Text>
                {BusinessAccountDetailsBuilder(control).map((item, index) => {
                    if (item.type === 'text') {
                        return (
                            <AnimateView
                                key={index}
                                translateY={20}
                                opacityValue={1}
                                initialScale={0.96}
                                scale={1}
                                duration={450}
                                delay={index * 80} // stagger animation
                            >
                                <InputForm {...item} />
                            </AnimateView>
                        );
                    }
                })}
            </View>
            <AnimateView
                {...{
                    delay: 250,
                    initialScale: 0.9,
                }}
            >
                <Button
                    {...{
                        title: 'Preview',
                        // onPress: handleSubmit(openModal),
                        onPress: () => setIsGstModal(true),
                        loading: false,
                        disabled: !isCorrectAddress,
                    }}
                />
            </AnimateView>
            <ActionModal
                {...{
                    isModalVisible: showWalletModal,
                    setIsModalVisible: setShowWalletModal,
                    header: 'Wallet Details Preview',
                    onCloseModal: onWalletModalClose,
                    isModalCenter: false,
                }}
            >
                <View style={styles.np_preview_container}>
                    {walletData?.map(
                        (
                            item: { label?: string; value?: string },
                            index: number,
                        ) => {
                            return (
                                <View
                                    key={index}
                                    style={styles.np_preview_content}
                                >
                                    <Text style={styles.np_preview_title}>
                                        {item.label || 'Label'}
                                    </Text>
                                    <Text style={styles.np_preview_text}>
                                        {item.value || 'Value'}
                                    </Text>
                                </View>
                            );
                        },
                    )}
                    <Button
                        {...{
                            title: 'Submit',
                            onPress: handleSubmit(onSubmit),
                            loading: false,
                            disabled: false,
                        }}
                    />
                </View>
            </ActionModal>
            <ActionModal
                {...{
                    isModalVisible: isGstModal,
                    setIsModalVisible: setIsGstModal,
                    header: 'GST Information',
                    onCloseModal: () => setIsGstModal(false),
                    isModalCenter: true,
                }}
            >
                <Text>helo</Text>
                <Button
                    {...{
                        title: 'Preview',
                        onPress: handleSubmit(openModal),
                        loading: false,
                        disabled: !isCorrectAddress,
                    }}
                />
            </ActionModal>
        </View>
    );
};

export default SetupYourWalletForm;
