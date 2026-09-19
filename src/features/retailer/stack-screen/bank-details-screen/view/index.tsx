/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Local Imports */
import useAddBankAccountViewModel from '../viewmodel/useAddBankAccountViewModel';

/** Components */
import NotFound from '@comp/not-found';
import { ContentLayout } from '@layout';
import ActionInfo from '@comp/action-info';
import ActionModal from '@comp/action-modal';
import DataStateWrapper from '@comp/view-state';
import SectionHeader from '@comp/section-header';
import BankSkeleton from './bank-skeleton/BankSkeleton';
import AddBankHeaderCard from './add-bank-button/AddBankHeaderCard';

/** Styles */
import { BankDetailsScreenStyles as styles } from './styles';
import BankCard from '@comp/bank-card';

/** Main Export */
const BankDetailsScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        bankList,
        isLoading,
        isError,
        isEmpty,
        refreshing,
        onRefresh,
        onAddBankPress,
        expandedBankId,
        isSettingPrimary,
        isRemoveModalVisible,
        setIsRemoveModalVisible,
        selectedBank,
        onToggleBankDetails,
        onTogglePrimary,
        onRemoveBankPress,
        onRemoveModalClose,
        onRemoveBankConfirm,
        isRemovingBank,
    } = useAddBankAccountViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Bank Accounts Details',
                    isScreenBack: true,
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    enableRefresh: true,
                    onRefresh: onRefresh,
                    refreshing: refreshing,
                    contentStyle: styles.np_container,
                }}
            >
                {/* Top Add Bank Action */}
                <AddBankHeaderCard onPress={onAddBankPress} />

                {/* Section Header */}
                <SectionHeader
                    title="Linked Bank Accounts"
                    subtitle="Manage your registered bank accounts for payouts"
                    style={styles.np_section_heading}
                />

                {/* Bank Accounts List with Loading & Empty State */}
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    isEmpty={isEmpty}
                    loadingComponent={<BankSkeleton />}
                    emptyComponent={
                        <NotFound
                            title="No bank accounts linked yet. Click 'Add Bank Account' above to link one."
                            containerStyle={styles.np_empty_container}
                        />
                    }
                >
                    <View style={styles.np_bank_list}>
                        {[...bankList]
                            .filter(
                                (bank) => bank.approvalStatus !== 'REJECTED',
                            )
                            .sort(
                                (a, b) =>
                                    Number(Boolean(b.primary)) -
                                    Number(Boolean(a.primary)),
                            )
                            .map((bank) => (
                                <BankCard
                                    key={bank.bankDetailsId}
                                    bank={bank}
                                    isExpanded={
                                        expandedBankId === bank.bankDetailsId
                                    }
                                    isPrimarySelected={Boolean(bank.primary)}
                                    onToggleDetails={() =>
                                        onToggleBankDetails(bank.bankDetailsId)
                                    }
                                    onTogglePrimary={(value) =>
                                        !isSettingPrimary &&
                                        onTogglePrimary(
                                            bank.bankDetailsId,
                                            value,
                                        )
                                    }
                                    onRemovePress={() =>
                                        onRemoveBankPress(bank)
                                    }
                                />
                            ))}
                    </View>
                </DataStateWrapper>
            </ContentLayout>

            <ActionModal
                isModalVisible={isRemoveModalVisible}
                setIsModalVisible={setIsRemoveModalVisible}
                header="Remove Bank Account"
                onCloseModal={onRemoveModalClose}
            >
                <ActionInfo
                    setIsCloseModal={setIsRemoveModalVisible}
                    onClick={onRemoveBankConfirm}
                    btnText="Remove"
                    title="Remove this bank account?"
                    description={`Are you sure you want to remove ${
                        selectedBank?.bankName || 'this bank account'
                    }? You will no longer be able to use it for payouts and settlements.`}
                    isLoading={isRemovingBank}
                />
            </ActionModal>
        </>
    );
};

export default BankDetailsScreen;
