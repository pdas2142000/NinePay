/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import { ContentLayout } from '@layout';
import SearchBar from '@comp/search-bar';
import FilterBox from '@comp/filter-box';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import BbpsHistoryFilter from './history-filter';
import HistoryDetailsSkeleton from './history-skeleton/HistoryDetailsSkeleton';

/**Images */
import BharatConnectLogo from '@images/bharat-connect/bc_promary.svg';

/**Details Content */
import AepsHistoryDetails from './details-content/AepsHistoryDetails';
import BbpsHistoryDetails from './details-content/BbpsHistoryDetails';
import DmtHistoryDetails from './details-content/DmtHistoryDetails';
import RechargeHistoryDetails from './details-content/RechargeHistoryDetails';

/**ViewModel */
import useHistoryDetailsViewModel from '../viewmodel/useHistoryDetailsViewModel';

/**Styles */
import { HistoryDetailsScreenStyles as styles } from './styles';

const HistoryDetailsScreen: React.FC = () => {
    const {
        historyType,
        bbpsHistoryData,
        rechargeHistoryData,
        searchText,
        setSearchText,
        clearSearch,
        filterModal,
        setFilterModal,
        filterData,
        setFilterData,
        clearFilter,
        hasActiveFilter,
        scrollY,
        onScroll,
        scrollRef,
        isLoading,
        isError,
        refreshing,
        onRefresh,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        screenName,
    } = useHistoryDetailsViewModel();
    const isPaginatedHistory =
        historyType === 'BBPS' || historyType === 'RECHARGE';
    const filterBox = (
        <FilterBox
            visible={filterModal}
            setVisible={setFilterModal}
            title="Filter"
            hasActiveFilter={hasActiveFilter}
            onClearFilter={clearFilter}
        >
            <BbpsHistoryFilter
                isRecharge={historyType === 'RECHARGE'}
                filterData={filterData}
                setFilterData={setFilterData}
                setFilterModal={setFilterModal}
            />
        </FilterBox>
    );

    return (
        <ContentLayout
            screenName={screenName}
            isScreenBack
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_content_container}
            enableRefresh={isPaginatedHistory}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onLoadMore={isPaginatedHistory ? fetchNextPage : undefined}
            hasNextPage={isPaginatedHistory && hasNextPage}
            loadingMore={isPaginatedHistory && isFetchingNextPage}
            isScrollWhenLoading={isPaginatedHistory && isLoading}
            headerBottomContent={
                isPaginatedHistory ? (
                    <View style={styles.np_header_actions}>
                        <SearchBar
                            value={searchText}
                            onChangeText={setSearchText}
                            onClear={clearSearch}
                            placeholder={
                                historyType === 'RECHARGE'
                                    ? 'Mobile number or customer ID'
                                    : 'Search by transaction reference ID'
                            }
                            accessibilityLabel={
                                historyType === 'RECHARGE'
                                    ? 'Mobile number or customer ID'
                                    : 'Search by transaction reference ID'
                            }
                            clearAccessibilityLabel="Clear search"
                            style={styles.np_search_bar}
                        />
                        {historyType === 'BBPS' ? filterBox : null}
                    </View>
                ) : undefined
            }
            headerChildren={
                historyType === 'BBPS' ? (
                    <View style={styles.np_image_box}>
                        <BharatConnectLogo width="100%" height="100%" />
                    </View>
                ) : historyType === 'RECHARGE' ? (
                    filterBox
                ) : undefined
            }
        >
            {historyType === 'RECHARGE' ? (
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    isEmpty={
                        !isLoading &&
                        !isError &&
                        rechargeHistoryData.length === 0
                    }
                    loadingComponent={<HistoryDetailsSkeleton />}
                    emptyComponent={
                        <NotFound
                            title="No recharge history available."
                            containerStyle={styles.np_type_placeholder}
                        />
                    }
                >
                    <RechargeHistoryDetails historyData={rechargeHistoryData} />
                </DataStateWrapper>
            ) : historyType === 'BBPS' ? (
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    isEmpty={
                        !isLoading && !isError && bbpsHistoryData.length === 0
                    }
                    loadingComponent={<HistoryDetailsSkeleton />}
                    emptyComponent={
                        <NotFound
                            title="No bill payment history available."
                            containerStyle={styles.np_type_placeholder}
                        />
                    }
                >
                    <BbpsHistoryDetails historyData={bbpsHistoryData} />
                </DataStateWrapper>
            ) : historyType === 'AEPS' ? (
                <AepsHistoryDetails />
            ) : (
                <DmtHistoryDetails />
            )}
        </ContentLayout>
    );
};

export default HistoryDetailsScreen;
