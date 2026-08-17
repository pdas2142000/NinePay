/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Imports */
import { BbpsBillerScreenStyles as styles } from './styles';
import useBbpsBillerViewModel from '../viewmodel/useBbpsBillerViewModel';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import AppFooter from '@comp/app-footer';
import SearchBar from '@comp/search-bar';
import LoaderBox from '@comp/loader-box';
import ImageBox from '@comp/image-box';

const BbpsBillerScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        displayName,
        billers,
        isLoading,
        isError,
        refreshing,
        onRefresh,
        searchText,
        setSearchText,
        clearSearch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        handleBillerPress,
    } = useBbpsBillerViewModel();

    console.log('billers', billers);

    return (
        <ContentLayout
            screenName="Select Biller"
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScrollWhenLoading={isLoading}
            enableRefresh
            refreshing={refreshing}
            onRefresh={onRefresh}
            onLoadMore={fetchNextPage}
            hasNextPage={hasNextPage}
            loadingMore={isFetchingNextPage}
            headerChildren={
                <View style={styles.np_bharat_connect_logo}>
                    <ImageBox
                        source={require('@images/bharat-connect/BC_primary.png')}
                        resizeMode="contain"
                    />
                </View>
            }
        >
            {!isLoading && !isError ? (
                <SearchBar
                    value={searchText}
                    onChangeText={setSearchText}
                    onClear={clearSearch}
                    placeholder="Search biller"
                    accessibilityLabel="Search billers"
                    clearAccessibilityLabel="Clear biller search"
                    style={styles.np_search_bar}
                />
            ) : null}
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={billers?.length === 0}
                loadingComponent={<LoaderBox />}
                emptyComponent={
                    <NotFound
                        title={
                            searchText.trim()
                                ? `No billers found for "${searchText.trim()}"`
                                : `No ${displayName} billers available`
                        }
                        containerStyle={styles.np_state_container}
                        isShowAnim
                    />
                }
            >
                <View style={styles.np_list}>
                    {(billers ?? []).map((biller) => {
                        // console.log('biller info', biller);
                        return (
                            <ActionListCard
                                key={biller?.id}
                                title={biller?.billerName}
                                onPress={() => handleBillerPress(biller)}
                                accessibilityLabel={`Select ${biller?.billerName}`}
                                showChevron
                                leading={
                                    <View style={styles.np_biller_icon}>
                                        <ImageBox
                                            source={require('@images/bill.png')}
                                            resizeMode="contain"
                                        />
                                    </View>
                                }
                            />
                        );
                    })}
                </View>
            </DataStateWrapper>
            <AppFooter />
        </ContentLayout>
    );
};

export default BbpsBillerScreen;
