/**React Imports */
import { View } from 'react-native';
import React from 'react';

/*Local Import*/
import { DepositCashAddToWalletScreenStyles as styles } from './styles';
import {
    AmountBuilder,
    DepositSlipBuilder,
    RechargeWalletBuilder,
} from '../builder/deposit-wallet.builder';
import useDepositCashAddToWalletViewModel from '../viewmodel/useDepositCashAddToWalletViewModel';

/**Components */
import WalletBanner from '@comp/wallet-banner';
import Button from '@comp/button';
import ActionModal from '@comp/action-modal';
import { ContentLayout } from '@layout';

/**Forms */
import {
    AmountInputForm,
    DateInputForm,
    DocumentUpload,
    DropdownForm,
    InputForm,
} from '@formFields';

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
        depositMode,
        AllOwnerBank,
    } = useDepositCashAddToWalletViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Add Money Offline',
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
                            imageUri: require('@images/add-money.png'),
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
                            {RechargeWalletBuilder(control, depositMode).map(
                                (item, index) => {
                                    if (item.type === 'dropdown') {
                                        return (
                                            <DropdownForm
                                                key={index}
                                                {...{
                                                    ...item,
                                                    flagedData: AllOwnerBank,
                                                }}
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
                                            <InputForm
                                                key={index}
                                                {...item}
                                                mode={depositMode}
                                            />
                                        );
                                    }
                                },
                            )}
                        </View>
                    </View>
                    <Button
                        {...{
                            title: 'Upload Deposit Slip',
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
