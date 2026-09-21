/**React Imports */
import React, { useMemo } from 'react';
import { View } from 'react-native';

/**Local Import */
import { navigate } from '@navigation/navigationService';
import RequestListData from './request-list-data/RequestListData';
import { RequestTabType } from '../model/trackRequestSingle.model';
import useTrackRequestSingleScreenViewModel from '../viewmodel/useTrackRequestSingleScreenViewModel';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';
import SupportRequestFilter from './support-request-filter';
import WithdrawalRequestFilter from './withdrawal-request-filter';

/**Components */
import NotFound from '@comp/not-found';
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import InternalError from '@comp/internal-error';
import SectionHeader from '@comp/section-header';
import SearchBar from '@comp/search-bar';

/**Styles */
import { TrackRequestSingleScreenStyles as styles } from './styles';
import BankCard from '@comp/bank-card';

/** Main Export */
const TrackRequestSingleScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        screenName,
        getStatusColor,
        getStatusText,
        ListData,
        isError,
        isLoading,
        isDataLength,
        bankList,
        type,
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        clearFilter,
        hasActiveFilter,
        withdrawalSearchText,
        setWithdrawalSearchText,
        clearWithdrawalSearch,
        withdrawalFilterData,
        setWithdrawalFilterData,
        clearWithdrawalFilter,
        hasActiveWithdrawalFilter,
        expandedBankId,
        setExpandedBankId,

        /**menual data */
        manualData,
        manualLoading,
        manualError,

        /**online data */
        onlineData,
        onlineLoading,
        onlineError,

        /**Support */
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        /**Refetch */
        refreshing,
        onRefresh,
    } = useTrackRequestSingleScreenViewModel();

    const filterConfig = useMemo(
        () =>
            type === 'SUPPORT'
                ? {
                      visible: filterModal,
                      setVisible: setFilterModal,
                      title: 'Filter Support Requests',
                      hasActiveFilter,
                      onClearFilter: clearFilter,
                      content: (
                          <SupportRequestFilter
                              filterData={filterData}
                              setFilterData={setFilterData}
                              setFilterModal={setFilterModal}
                          />
                      ),
                  }
                : type === 'WITHDRAWAL'
                ? {
                      visible: filterModal,
                      setVisible: setFilterModal,
                      title: 'Filter Withdrawal Requests',
                      hasActiveFilter: hasActiveWithdrawalFilter,
                      onClearFilter: clearWithdrawalFilter,
                      content: (
                          <WithdrawalRequestFilter
                              filterData={withdrawalFilterData}
                              setFilterData={setWithdrawalFilterData}
                              setFilterModal={setFilterModal}
                          />
                      ),
                  }
                : undefined,
        [
            clearFilter,
            clearWithdrawalFilter,
            filterData,
            filterModal,
            hasActiveFilter,
            hasActiveWithdrawalFilter,
            setFilterData,
            setFilterModal,
            setWithdrawalFilterData,
            type,
            withdrawalFilterData,
        ],
    );

    const renderRechargeSection = (
        title: string,
        data: any[],
        loading: boolean,
        error: boolean,
        marginTop = 0,
        headerType: string,
    ) => {
        if (data.length === 0) {
            return null;
        }

        return (
            <View style={{ marginTop }}>
                <View style={styles.np_recharge_header_box}>
                    <SectionHeader
                        title={title}
                        subtitle={
                            headerType === 'online'
                                ? 'Payments made through the online gateway'
                                : 'Bank transfer and deposit requests'
                        }
                        showAction={data.length > 5}
                        onActionPress={() =>
                            navigate('TopupListScreen', { type: headerType })
                        }
                    />
                </View>
                <DataStateWrapper
                    isLoading={loading}
                    isError={error}
                    isEmpty={!loading && data.length === 0}
                    loadingComponent={<TicketListSkeleton />}
                    errorComponent={<InternalError />}
                    emptyComponent={
                        <NotFound
                            title="No requests found."
                            containerStyle={styles.np_empty_container}
                        />
                    }
                >
                    <RequestListData
                        ListData={data.slice(0, 5)}
                        getStatusColor={getStatusColor}
                        getStatusText={getStatusText}
                        type={type as RequestTabType}
                        headerType={headerType}
                    />
                </DataStateWrapper>
            </View>
        );
    };

    return (
        <ContentLayout
            {...{
                screenName: screenName ?? '--',
                onScroll,
                scrollY,
                scrollRef,
                contentStyle:
                    type === 'RECHARGE'
                        ? styles.np_recharge_container
                        : styles.np_container,
                isScreenBack: true,
                onLoadMore: fetchNextPage,
                hasNextPage,
                loadingMore: isFetchingNextPage,
                isScrollWhenLoading: isLoading,
                enableRefresh: true,
                refreshing,
                onRefresh,
                headerBottomContent:
                    type === 'WITHDRAWAL' ? (
                        <SearchBar
                            value={withdrawalSearchText}
                            onChangeText={setWithdrawalSearchText}
                            onClear={clearWithdrawalSearch}
                            placeholder="Search by Withdraw Request ID"
                            accessibilityLabel="Search by Withdraw Request ID"
                            clearAccessibilityLabel="Clear Withdraw Request ID search"
                            style={styles.np_search_bar}
                        />
                    ) : undefined,
                filterConfig,
            }}
        >
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={isDataLength}
                errorComponent={<InternalError />}
                loadingComponent={<TicketListSkeleton />}
                emptyComponent={
                    <NotFound
                        title={
                            type === 'BANK_REQUEST'
                                ? 'No bank requests found.'
                                : type === 'PAYMENT_REQUEST'
                                ? 'No payment requests found.'
                                : type === 'RECHARGE'
                                ? 'No recharge transactions found.'
                                : type === 'WITHDRAWAL'
                                ? 'No withdrawal requests found.'
                                : 'No requests yet. Create a new request whenever you need assistance.'
                        }
                        containerStyle={styles.np_empty_container}
                    />
                }
            >
                {type === 'RECHARGE' ? ( 
                    <View>
                        <>
                            {renderRechargeSection(
                                'Online Recharge',
                                onlineData,
                                onlineLoading,
                                onlineError,
                                0,
                                'online',
                            )}

                            {renderRechargeSection(
                                'Offline Recharge',
                                manualData,
                                manualLoading,
                                manualError,
                                20,
                                'manual',
                            )}
                        </>
                    </View>
                ) : type === 'BANK_REQUEST' ? (
                    <View style={styles.np_bank_list}>
                        {bankList
                            .filter(
                                (bank) => bank.approvalStatus !== 'REJECTED',
                            )
                            .map((bank) => (
                                <BankCard
                                    key={bank.bankDetailsId}
                                    bank={bank}
                                    isExpanded={
                                        expandedBankId === bank.bankDetailsId
                                    }
                                    onToggleDetails={() =>
                                        setExpandedBankId((current) =>
                                            current === bank.bankDetailsId
                                                ? null
                                                : bank.bankDetailsId,
                                        )
                                    }
                                />
                            ))}
                    </View>
                ) : (
                    <RequestListData
                        ListData={ListData}
                        getStatusColor={getStatusColor}
                        getStatusText={getStatusText}
                        type={type as RequestTabType}
                    />
                )}
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default TrackRequestSingleScreen;
