/**React Imports */
import React, { useMemo } from 'react';
import { View } from 'react-native';

/**Components */
import { ContentLayout } from '@layout';
import ImageBox from '@comp/image-box';
import SearchBar from '@comp/search-bar';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import BbpsHistoryFilter from './history-filter';
import HistoryDetailsSkeleton from './history-skeleton/HistoryDetailsSkeleton';

/**Details Content */
import AepsHistoryDetails from './details-content/AepsHistoryDetails';
import BbpsHistoryDetails from './details-content/BbpsHistoryDetails';
import DmtHistoryDetails from './details-content/DmtHistoryDetails';

/**ViewModel */
import useHistoryDetailsViewModel from '../viewmodel/useHistoryDetailsViewModel';

/**Styles */
import { HistoryDetailsScreenStyles as styles } from './styles';

const HistoryDetailsScreen: React.FC = () => {
    const {
        historyType,
        bbpsHistoryData,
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
    } = useHistoryDetailsViewModel();

    const filterConfig = useMemo(
        () => ({
            visible: filterModal,
            setVisible: setFilterModal,
            title: 'Filter',
            placement: 'headerBottom' as const,
            hasActiveFilter,
            onClearFilter: clearFilter,
            content: (
                <BbpsHistoryFilter
                    filterData={filterData}
                    setFilterData={setFilterData}
                    setFilterModal={setFilterModal}
                />
            ),
        }),
        [
            clearFilter,
            filterData,
            filterModal,
            hasActiveFilter,
            setFilterData,
            setFilterModal,
        ],
    );

    return (
        <ContentLayout
            screenName="History Details"
            isScreenBack
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={styles.np_content_container}
            enableRefresh={historyType === 'BBPS'}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onLoadMore={historyType === 'BBPS' ? fetchNextPage : undefined}
            hasNextPage={historyType === 'BBPS' && hasNextPage}
            loadingMore={historyType === 'BBPS' && isFetchingNextPage}
            isScrollWhenLoading={historyType === 'BBPS' && isLoading}
            headerBottomContent={
                historyType === 'BBPS' ? (
                    <SearchBar
                        value={searchText}
                        onChangeText={setSearchText}
                        onClear={clearSearch}
                        placeholder="Search by transaction reference ID"
                        accessibilityLabel="Search by transaction reference ID"
                        clearAccessibilityLabel="Clear search by transaction reference ID"
                        style={styles.np_search_bar}
                    />
                ) : undefined
            }
            filterConfig={
                historyType === 'BBPS' &&
                (bbpsHistoryData.length > 0 || hasActiveFilter)
                    ? filterConfig
                    : undefined
            }
            headerChildren={
                historyType === 'BBPS' ? (
                    <View style={styles.np_image_box}>
                        <ImageBox
                            source={require('@images/bharat-connect/BC_primary.png')}
                            resizeMode="contain"
                        />
                    </View>
                ) : undefined
            }
        >
            {historyType === 'BBPS' ? (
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
