/**React Imports */
import React from 'react';
import { Image, View } from 'react-native';

/**Local Imports */
import { BbpsBillerScreenStyles as styles } from './styles';
import useBbpsBillerViewModel from '../viewmodel/useBbpsBillerViewModel';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import Spinner from '@comp/spinner';
import AppFooter from '@comp/app-footer';
import SearchBar from '@comp/search-bar';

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
    } = useBbpsBillerViewModel();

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
                loadingComponent={
                    <View style={styles.np_state_container}>
                        <Spinner />
                    </View>
                }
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
                    {(billers ?? []).map((biller) => (
                        <ActionListCard
                            key={biller.id}
                            title={biller.billerName}
                            accessibilityLabel={`Select ${biller.billerName}`}
                            showChevron
                            leading={
                                <Image
                                    source={require('@images/bill.png')}
                                    resizeMode="contain"
                                    style={styles.np_biller_icon}
                                />
                            }
                        />
                    ))}
                </View>
            </DataStateWrapper>
            <AppFooter />
        </ContentLayout>
    );
};

export default BbpsBillerScreen;
