/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import BankDetailsSection from './form-sections/BankDetailsSection';
import BusinessInformationSection from './form-sections/BusinessInformationSection';
import GstModalContent from './modal-content/GstModalContent';
import WalletPreviewContent from './modal-content/WalletPreviewContent';

/**Components */
import ActionModal from '@comp/action-modal';

/**Styles */
import { SetupYourWalletStyles as styles } from './styles';

/**Main Export */
const SetupYourWalletForm: React.FC<any> = ({
    control,
    handleSubmit,
    openModal,
    onSubmit,
    activeModal,
    closeModal,
    setIsModalVisible,
    walletData,
    isAddressLoading,
    currentAddress,
    isActive,
    handleGstToggle,
    handleGstVerify,
    isGstVerified,
    isGstVerificationPending,
    isPending,
    isBankVerified,
    isBankVerifying,
    handleBankVerify,
}) => {
    const isGstModal = activeModal === 'GST';
    const modalHeader = isGstModal
        ? 'GST Information'
        : 'Wallet Details Preview';

    return (
        <View style={styles.np_form_container}>
            <BankDetailsSection
                control={control}
                onVerify={handleBankVerify}
                isVerified={isBankVerified}
                isVerifying={isBankVerifying}
            />
            {isBankVerified && (
                <BusinessInformationSection
                    control={control}
                    isAddressLoading={isAddressLoading}
                    currentAddress={currentAddress}
                />
            )}
            <ActionModal
                {...{
                    isModalVisible: activeModal !== null,
                    setIsModalVisible,
                    header: modalHeader,
                    onCloseModal: closeModal,
                    isModalCenter: isGstModal,
                }}
            >
                {isGstModal ? (
                    <GstModalContent
                        control={control}
                        isActive={isActive}
                        onToggle={handleGstToggle}
                        onVerify={handleGstVerify}
                        onReview={handleSubmit(openModal)}
                        isVerified={isGstVerified}
                        isVerifying={isGstVerificationPending}
                    />
                ) : (
                    <WalletPreviewContent
                        walletData={walletData}
                        onSubmit={handleSubmit(onSubmit)}
                        isPending={isPending}
                    />
                )}
            </ActionModal>
        </View>
    );
};

export default SetupYourWalletForm;
