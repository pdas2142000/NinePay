/**React Imports */
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

/**Local Import */
import {
    BusinessAccountDetailsBuilder,
    BusinessAddressDetailsBuilder,
    BusinessGstBuilder,
} from '../builder/business-details.builder';

/**Components */
import Button from '@comp/button';
import { InputForm } from '@formFields';
import ActionModal from '@comp/action-modal';
import ToggleSwitch from '@comp/toggle-switch';
import SectionHeader from '@comp/section-header';

/**Styles */
import { colors, IconProps, ms } from '@theme';
import { SetupYourWalletStyles as styles } from './styles';

/**Icons */
import InfoIcon from '@svgs/info.svg';
import VerifyBank from './VerifyBank';
import WalletIcon from '@svgs/wallet.svg';
import VerifyCheckIcon from '@svgs/verify-check.svg';
import ActionListCard from '@comp/action-list-card';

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
    handleGstToggle,
    handleGstVerify,
    isGstVerified,
    isGstVerificationPending,
    isGstModal,
    setIsGstModal,
    isPending,
    modalType,
    isBankVerified,
}) => {
    return (
        <View style={styles.np_form_container}>
            <ActionListCard
                title={
                    isBankVerified
                        ? 'Bank account verified'
                        : 'Verify your bank account details'
                }
                subtitle={
                    isBankVerified
                        ? 'Tap to review or change your bank account.'
                        : 'Verify your bank account to continue.'
                }
                onPress={() => openModal(undefined, 'BANK_VERIFY')}
                accessibilityLabel={
                    isBankVerified
                        ? 'Review or change your verified bank account'
                        : 'Verify your bank account details'
                }
                leading={
                    <WalletIcon {...IconProps(19)} fill={colors.np_primary} />
                }
                titleAccessory={
                    isBankVerified ? (
                        <VerifyCheckIcon
                            {...IconProps(18)}
                            fill={colors.np_green}
                        />
                    ) : undefined
                }
                highlighted={isBankVerified}
                showChevron
            />
            {isBankVerified && (
                <>
                    <View style={styles.np_note_container}>
                        <View style={styles.np_info_container}>
                            <InfoIcon
                                {...IconProps(13)}
                                fill={colors.np_primary}
                            />
                            <Text
                                style={[
                                    styles.np_toggle_text,
                                    {
                                        marginTop: ms(-2),
                                        lineHeight: ms(17),
                                    },
                                ]}
                            >
                                All fields marked with (
                                <Text style={{ color: colors.np_error }}>
                                    *
                                </Text>
                                ) are mandatory and must be completed.
                            </Text>
                        </View>
                        <View style={styles.np_info_container}>
                            <InfoIcon
                                {...IconProps(13)}
                                fill={colors.np_primary}
                            />
                            <Text
                                style={[
                                    styles.np_toggle_text,
                                    {
                                        marginTop: ms(-2),
                                        lineHeight: ms(17),
                                    },
                                ]}
                            >
                                Please make sure the address below matches your
                                shop's current location.
                            </Text>
                        </View>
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
                            <Text style={styles.np_toggle_text}>
                                {currentAddress}
                            </Text>
                        )}
                    </View>
                    <SectionHeader
                        title="Banking Details"
                        subtitle="Add your bank details for seamless payouts and refunds."
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_input_container}>
                        {BusinessAccountDetailsBuilder(
                            control,
                            isBankVerified,
                        ).map((item, index) => {
                            if (item.type === 'text') {
                                return <InputForm {...item} key={index} />;
                            }
                            return null;
                        })}
                    </View>
                    <SectionHeader
                        title="Business Information"
                        subtitle="Enter your registered business details to complete setup."
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_input_container}>
                        {BusinessAddressDetailsBuilder(control).map(
                            (item, index) => {
                                if (item.type === 'text') {
                                    return <InputForm {...item} key={index} />;
                                }
                                return null;
                            },
                        )}
                    </View>
                </>
            )}
            <ActionModal
                {...{
                    isModalVisible: showWalletModal,
                    setIsModalVisible: setShowWalletModal,
                    header:
                        modalType === 'BANK_VERIFY'
                            ? 'Verify Your Bank'
                            : 'Wallet Details Preview',
                    onCloseModal: onWalletModalClose,
                    isModalCenter: false,
                }}
            >
                {modalType === 'BANK_VERIFY' ? (
                    <VerifyBank {...{ setShowWalletModal }} />
                ) : (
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
                                loading: isPending,
                                disabled: false,
                            }}
                        />
                    </View>
                )}
            </ActionModal>

            {/* GST model */}
            <ActionModal
                {...{
                    isModalVisible: isGstModal,
                    setIsModalVisible: setIsGstModal,
                    header: 'GST Information',
                    onCloseModal: () => setIsGstModal(false),
                    isModalCenter: true,
                }}
            >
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
                            {...{
                                isActive: isActive,
                                onToggle: handleGstToggle,
                                nagativeText: 'No',
                                positiveText: 'Yes',
                                toggleColor: colors.np_primary,
                            }}
                        />
                    </View>
                    {isActive &&
                        BusinessGstBuilder(control).map((item, index) => {
                            if (item.type === 'text') {
                                return (
                                    <InputForm
                                        {...item}
                                        key={index}
                                        openVerifyModal={handleGstVerify}
                                        isLoading={isGstVerificationPending}
                                        isVerified={isGstVerified}
                                    />
                                );
                            }
                        })}
                    <Button
                        {...{
                            title: 'Review Details',
                            onPress: handleSubmit(openModal),
                            loading: false,
                            disabled:
                                isGstVerificationPending ||
                                (isActive && !isGstVerified),
                        }}
                    />
                </View>
            </ActionModal>
        </View>
    );
};

export default SetupYourWalletForm;
