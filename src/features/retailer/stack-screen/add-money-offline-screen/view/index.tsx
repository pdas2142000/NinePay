/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Library */
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**Local Import */
import {
    AmountBuilder,
    DepositSlipBuilder,
    RechargeWalletBuilder,
} from '../builder/addMoneyOffline.builder';
import useAddMoneyOfflineViewModel from '../viewmodel/useAddMoneyOfflineViewModel';

/**Components */
import WalletBanner from '@comp/wallet-banner';
import Button from '@comp/button';
import ActionModal from '@comp/action-modal';
import NoticeCard from '@comp/notice-card';
import SectionHeader from '@comp/section-header';
import SelectionList from '@comp/selection-list';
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
import AddMoneyImage from '@images/add-money.svg';
import InfoIcon from '@svgs/info.svg';

import CompanyAccount from '../../wallet-options-screen/view/CompanyAccount';
import AccountQRDetailsContent from '../../wallet-options-screen/view/account-qr-details';
import UseOfBankAccount from '../../wallet-options-screen/view/UseOfBankAccount';
import { WalletOptionsStyles as accountStyles } from '../../wallet-options-screen/view/styles';

/**Styles */
import { AddMoneyOfflineScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import LoaderBox from '@comp/loader-box';

const AddMoneyOfflineScreen: React.FC = () => {
    const insets = useSafeAreaInsets();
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
        isAllOwnerBankLoading,
        selectedAccount,
        setSelectedAccount,
        bankModalType,
        openBankModal,
        handleCopy,
        QUICK_AMOUNTS,
        handleAmountSelect,
    } = useAddMoneyOfflineViewModel();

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
                    <WalletBanner ImageComponent={AddMoneyImage} />
                    {(AllOwnerBank?.length ?? 0) > 0 && (
                        <View style={styles.np_bank_section}>
                            <SectionHeader
                                title="NinePay Bank Account"
                                subtitle="Transfer to this verified account"
                            >
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={accountStyles.np_list_info_box}
                                    onPress={() =>
                                        openBankModal('NINEPAY_BANK')
                                    }
                                >
                                    <InfoIcon
                                        {...IconProps(10)}
                                        fill={colors.np_primary}
                                    />
                                    <Text
                                        style={
                                            accountStyles.np_list_description
                                        }
                                    >
                                        How to use
                                    </Text>
                                </TouchableOpacity>
                            </SectionHeader>
                            {isAllOwnerBankLoading ? (
                                <View style={styles.np_bank_loader}>
                                    <LoaderBox />
                                </View>
                            ) : (
                                <CompanyAccount
                                    openModal={(type) => openBankModal(type)}
                                    selectAccountDetails={selectedAccount}
                                    handleCopy={handleCopy}
                                />
                            )}
                        </View>
                    )}
                    <SectionHeader
                        title="Deposit Amount"
                        subtitle="Enter the amount deposited to our bank account"
                        style={styles.np_section_heading}
                    />
                    {AmountBuilder(control).map((item, index) => {
                        if (item.type === 'amount') {
                            return (
                                <AmountInputForm
                                    key={index}
                                    {...item}
                                    quickAmounts={QUICK_AMOUNTS}
                                    onQuickAmountSelect={handleAmountSelect}
                                />
                            );
                        }
                    })}
                    <SectionHeader
                        title="Payment Details"
                        subtitle="Provide details so we can verify your deposit"
                        style={styles.np_section_heading}
                    />
                    <View style={styles.np_deposit_form}>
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
                                        <DateInputForm key={index} {...item} />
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
                </View>
            </ContentLayout>
            <View
                style={[
                    styles.np_footer,
                    { paddingBottom: Math.max(insets.bottom, 15) },
                ]}
            >
                <Button
                    title="Upload Deposit Slip"
                    onPress={onSubmit}
                    loading={isPending}
                    disabled={isPending}
                    topMargin={0}
                />
            </View>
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
            <ActionModal
                isModalVisible={bankModalType !== null}
                setIsModalVisible={(visible) => {
                    if (!visible) openBankModal(null);
                }}
                header={
                    bankModalType === 'SELECT_BANK'
                        ? 'Select Bank'
                        : bankModalType === 'SHOW_QR'
                        ? 'Account QR Code'
                        : 'Use of NinePay Bank Account'
                }
                isModalCenter={bankModalType !== 'SELECT_BANK'}
                onCloseModal={() => openBankModal(null)}
            >
                <View style={accountStyles.np_action_modal}>
                    {bankModalType === 'SELECT_BANK' ? (
                        <View style={styles.np_bank_list}>
                            {AllOwnerBank?.map((item) => (
                                <SelectionList
                                    key={item.companyBankAccountId}
                                    imageUrl={item.bankLogoUrl}
                                    title={item.bankName}
                                    subTitle={item.accountNumber}
                                    isSelected={
                                        selectedAccount?.companyBankAccountId ===
                                        item.companyBankAccountId
                                    }
                                    onPress={() => {
                                        setSelectedAccount(item);
                                        openBankModal(null);
                                    }}
                                />
                            ))}
                        </View>
                    ) : bankModalType === 'SHOW_QR' ? (
                        <AccountQRDetailsContent
                            selectAccountDetails={selectedAccount}
                            handleCopy={handleCopy}
                        />
                    ) : bankModalType === 'NINEPAY_BANK' ? (
                        <UseOfBankAccount />
                    ) : null}
                </View>
            </ActionModal>
        </>
    );
};

export default AddMoneyOfflineScreen;
