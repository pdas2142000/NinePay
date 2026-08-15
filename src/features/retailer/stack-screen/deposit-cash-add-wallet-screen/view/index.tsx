/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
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
import NoticeCard from '@comp/notice-card';
import SectionHeader from '@comp/section-header';
import { ContentLayout } from '@layout';
import {
    AmountInputForm,
    DateInputForm,
    DocumentUpload,
    DropdownForm,
    InputForm,
} from '@formFields';

/**Icons */
import ShieldCheckIcon from '@svgs/shield-check-outline.svg';

/**Styles */
import { DepositCashAddToWalletScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';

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
                    <WalletBanner imageUri={require('@images/add-money.png')} />
                    <SectionHeader
                        title="Deposit Amount"
                        subtitle="Enter the amount deposited to our bank account"
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_deposit_form}>
                        {AmountBuilder(control).map((item, index) => {
                            if (item.type === 'amount') {
                                return (
                                    <AmountInputForm key={index} {...item} />
                                );
                            }
                        })}
                    </View>
                    <SectionHeader
                        title="Payment Details"
                        subtitle="Provide details so we can verify your deposit"
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_deposit_form}>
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
                    <NoticeCard
                        title="Keep your deposit slip ready"
                        description="You will upload the receipt after submitting these details."
                        icon={
                            <ShieldCheckIcon
                                {...IconProps(16)}
                                fill={colors.np_primary}
                            />
                        }
                        style={styles.np_notice_card}
                    />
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
                    <NoticeCard
                        title="Upload a clear receipt"
                        description="Make sure the amount, date and transaction reference are readable."
                        icon={
                            <ShieldCheckIcon
                                {...IconProps(16)}
                                fill={colors.np_primary}
                            />
                        }
                    />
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
