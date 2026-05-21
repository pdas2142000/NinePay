/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import { InputForm } from '../../../../components/forms/fields';
import { BusinessDetailsBuilder } from '../../../../components/forms/core/form-builders/businessDetailsBuilder';
import useSetupYourWallet from '../../../../viewmodels/content-viewmodels/useSetupYourWallet';

/**Components */
import Button from '../../../../components/button/Button';
import ActionModal from '../../../../components/action-modal/ActionModal';

/**Main Export */
const SetupYourWalletForm: React.FC = () => {
    const {
        control,
        handleSubmit,
        onSubmit,
        setShowWalletModal,
        showWalletModal,
        onWalletModalClose,
        walletData,
    } = useSetupYourWallet();

    // console.log('walletData', walletData);

    return (
        <View style={styles.np_form_container}>
            {BusinessDetailsBuilder(control).map((item, index) => {
                if (item.type === 'text') {
                    return <InputForm key={index} {...item} />;
                }
            })}
            <Button
                {...{
                    title: 'Preview Wallet Details',
                    onPress: handleSubmit(onSubmit),
                    loading: false,
                    disabled: false,
                }}
            />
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
                    {walletData?.map((item, index) => {
                        return (
                            <View key={index} style={styles.np_preview_content}>
                                <Text style={styles.np_preview_title}>
                                    {item.label || 'Label'}
                                </Text>
                                <Text style={styles.np_preview_text}>
                                    {item.value || 'Value'}.
                                </Text>
                            </View>
                        );
                    })}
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
        </View>
    );
};

export default SetupYourWalletForm;
