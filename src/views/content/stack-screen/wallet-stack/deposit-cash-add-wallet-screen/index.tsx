/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { DepositCashAddToWalletScreenStyles as styles } from './styles';
import {
    AmountBuilder,
    DepositSlipBuilder,
    RechargeWalletBuilder,
} from '../../../../../components/forms/core/form-builders';
import useDepositCashAddToWalletViewModel from '../../../../../viewmodels/content-viewmodels/wallet/useDepositCashAddToWalletViewModel';

/**Components */
import ContentLayout from '../../../../../components/layout/content-layout/ContentLayout';
import WalletBanner from '../../../../../components/common/wallet-banner/WalletBanner';
import AmountInputForm from '../../../../../components/forms/fields/amount-input-form/AmountInputForm';
import DropdownForm from '../../../../../components/forms/fields/dropdown-form/DropdownForm';
import DateInputForm from '../../../../../components/forms/fields/date-input-form/DateInputForm';
import { InputForm } from '../../../../../components/forms/fields';
import Button from '../../../../../components/common/button/Button';
import ActionModal from '../../../../../components/common/action-modal/ActionModal';
import DocumentUpload from '../../../../../components/forms/fields/document-upload/DocumentUpload';

const DepositCashAddToWalletScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        control,
        onSubmit,
        setShowModal,
        showModal,
        onSlipSubmit,
        slipControl,
        isPending,
        DepositRecieptPending,
    } = useDepositCashAddToWalletViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Deposit Cash & Add to Wallet',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                }}
            >
                <View style={styles.np_wrapper}>
                    <WalletBanner
                        {...{
                            imageUri: require('@images/send-money.png'),
                            title: `Deposit cash and\nadd it to your wallet.`,
                        }}
                    />
                    <View style={styles.np_deposit_form}>
                        {AmountBuilder(control).map((item, index) => {
                            if (item.type === 'amount') {
                                return (
                                    <AmountInputForm key={index} {...item} />
                                );
                            }
                        })}
                        <View style={styles.np_form_content}>
                            {RechargeWalletBuilder(control).map(
                                (item, index) => {
                                    if (item.type === 'dropdown') {
                                        return (
                                            <DropdownForm
                                                key={index}
                                                {...item}
                                            />
                                        );
                                    }
                                    if (item.type === 'date') {
                                        return (
                                            <DateInputForm
                                                key={index}
                                                {...item}
                                            />
                                        );
                                    }
                                    if (
                                        item.type === 'text' ||
                                        item.type === 'textarea'
                                    ) {
                                        return (
                                            <InputForm key={index} {...item} />
                                        );
                                    }
                                },
                            )}
                        </View>
                    </View>
                    <Button
                        {...{
                            title: 'Submit',
                            onPress: onSubmit,
                            loading: isPending,
                            disabled: isPending,
                        }}
                    />
                </View>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    header: 'Add Deposit Slip',
                    isModalCenter: true,
                    onCloseModal: () => setShowModal(false),
                }}
            >
                <View style={styles.np_slip_form}>
                    {DepositSlipBuilder(slipControl).map((item, index) => {
                        if (item.type === 'file') {
                            return <DocumentUpload key={index} {...item} />;
                        }
                    })}
                    <Button
                        {...{
                            title: 'Upload',
                            onPress: onSlipSubmit,
                            loading: DepositRecieptPending,
                            disabled: DepositRecieptPending,
                        }}
                    />
                </View>
            </ActionModal>
        </>
    );
};

export default DepositCashAddToWalletScreen;
