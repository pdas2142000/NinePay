/**React Imports */
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';

/**Components */
import { ContentLayout } from '@layout';
import ImageBox from '@comp/image-box';
import SearchBar from '@comp/search-bar';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import LoaderBox from '@comp/loader-box';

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
            content: (
                <Text style={styles.np_filter_coming_soon}>
                    Filter is coming soon
                </Text>
            ),
        }),
        [filterModal, setFilterModal],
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
                        placeholder="Search by transaction ID"
                        accessibilityLabel="Search by transaction ID"
                        clearAccessibilityLabel="Clear search by transaction ID"
                        style={styles.np_search_bar}
                    />
                ) : undefined
            }
            filterConfig={historyType === 'BBPS' ? filterConfig : undefined}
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
                    loadingComponent={<LoaderBox />}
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
