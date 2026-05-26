/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';
import { InputForm } from '../../../../components/forms/fields';
import { BusinessDetailsBuilder } from '../../../../components/forms/core/form-builders/businessDetailsBuilder';

/**Components */
import Button from '../../../../components/button/Button';
import ActionModal from '../../../../components/action-modal/ActionModal';
import AnimateView from '../../../../components/animate-view/AnimateView';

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
}) => {
    // console.log('walletData', walletData);

    return (
        <View style={styles.np_form_container}>
            {BusinessDetailsBuilder(control).map((item, index) => {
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
            <AnimateView
                {...{
                    delay: 250,
                    initialScale: 0.9,
                }}
            >
                <Button
                    {...{
                        title: 'Preview',
                        onPress: handleSubmit(openModal),
                        loading: false,
                        disabled: false,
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
        </View>
    );
};

export default SetupYourWalletForm;
