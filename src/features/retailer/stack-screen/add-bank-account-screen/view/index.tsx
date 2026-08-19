/** React Imports */
import React from 'react';
import { View } from 'react-native';

/** Local Imports */
import { AddBankAccountScreenStyles as styles } from './styles';
import AddBankHeaderCard from './add-bank-button/AddBankHeaderCard';
import BankCard from './bank-card/BankCard';
import BankSkeleton from './bank-skeleton/BankSkeleton';

/** Components */
import { ContentLayout } from '@layout';
import SectionHeader from '@comp/section-header';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import useAddBankAccountViewModel from '../viewmodel/useAddBankAccountViewModel';

const AddBankAccountScreen: React.FC = () => {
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
    } = useAddBankAccountViewModel();

    return (
        <ContentLayout
            {...{
                screenName: 'Bank Accounts',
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
                <View style={{ gap: 14 }}>
                    {bankList.map((bank) => (
                        <BankCard key={bank.bankDetailsId} bank={bank} />
                    ))}
                </View>
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default AddBankAccountScreen;
