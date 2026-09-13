/**React Imports */
import React, { useMemo } from 'react';

/**Local Import */
import useTopupListViewModel from '../viewmodel/useTopupListViewModel';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';
import { navigate } from '@navigation/navigationService';
import { formatDate, formatText, formatWithCommas } from '@utils';
import TopupFilter from './TopupFilter';

/**Components */
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import InternalError from '@comp/internal-error';
import NotFound from '@comp/not-found';
import { AnimatedFlatList } from '@comp/animated-list';
import RequestListCard from '@comp/request-list-card';
import SearchBar from '@comp/search-bar';

/**Styles */
import { TopupListScreenStyles as styles } from './styles';

const TopupListScreen: React.FC = () => {
    const {
        //common
        onScroll,
        scrollRef,
        scrollY,
        type,

        //Header
        headerText,

        //Service
        loading,
        error,
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        //Screen refrisher
        onRefresh,
        refreshing,

        //Action
        getStatusColor,
        getStatusText,

        // Filter
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        clearFilter,
        hasActiveFilter,
        searchText,
        setSearchText,
        clearSearch,
    } = useTopupListViewModel();

    const filterConfig = useMemo(() => {
        // ONLINE type ke liye filter hide
        if (type === 'online') {
            return undefined;
        }

        return {
            visible: filterModal,
            setVisible: setFilterModal,
            title: 'Filter',
            onClearFilter: clearFilter,
            hasActiveFilter,
            content: (
                <TopupFilter
                    {...{
                        setFilterData,
                        setFilterModal,
                        filterData,
                    }}
                />
            ),
        };
    }, [
        type,
        filterModal,
        setFilterModal,
        setFilterData,
        filterData,
        clearFilter,
        hasActiveFilter,
    ]);

    return (
        <ContentLayout
            {...{
                screenName: headerText || 'Recharge Requests',
                isScreenBack: true,
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                enableRefresh: true,
                refreshing: refreshing,
                onRefresh: onRefresh,
                onLoadMore: fetchNextPage,
                hasNextPage: hasNextPage,
                loadingMore: isFetchingNextPage,
                isScrollWhenLoading: loading,
                headerBottomContent: (
                    <SearchBar
                        value={searchText}
                        onChangeText={setSearchText}
                        onClear={clearSearch}
                        placeholder="Search by transaction ID"
                        accessibilityLabel="Search by transaction ID"
                        clearAccessibilityLabel="Clear transaction ID search"
                        style={styles.np_search_bar}
                    />
                ),
                filterConfig,
            }}
        >
            <DataStateWrapper
                isLoading={loading}
                isError={error}
                isEmpty={!loading && data.length === 0}
                loadingComponent={<TicketListSkeleton />}
                errorComponent={<InternalError />}
                emptyComponent={
                    <NotFound
                        title="No data found"
                        containerStyle={styles.np_empty_container}
                    />
                }
            >
                <AnimatedFlatList<any>
                    data={data || []}
                    keyExtractor={(item, index) =>
                        item?.orderId ??
                        item?.rechargeRequestId ??
                        item?.transactionId ??
                        index.toString()
                    }
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        const status =
                            item?.status ?? item?.transactionPaymentStatus;
                        const category = `₹${formatWithCommas(
                            item?.amount ?? 0,
                        )}`;
                        const title = formatText(
                            item?.orderId ??
                                item?.customeRechargeRequestId ??
                                'N/A',
                        ).toUpperCase();
                        const subtitle = formatText(
                            item?.paymentMode ?? 'Online Recharge',
                        ).toUpperCase();

                        return (
                            <RequestListCard
                                category={category}
                                date={formatDate(
                                    item?.createdAt,
                                    'Do MMM YYYY',
                                )}
                                title={title}
                                subtitle={subtitle}
                                status={getStatusText(status)}
                                statusColor={getStatusColor(status)}
                                accessibilityLabel={`Open ${title} recharge request`}
                                onPress={() =>
                                    navigate('TrackDetailsScreen', {
                                        id:
                                            item?.orderId ??
                                            item?.rechargeRequestId,
                                        type: 'RECHARGE',
                                        headerType: type,
                                    })
                                }
                            />
                        );
                    }}
                    scrollEnabled={false}
                    itemSpacing={15}
                />
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default TopupListScreen;
