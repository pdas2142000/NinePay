/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryScreenStyles as styles } from './styles';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import { colors, IconProps } from '../../../../theme';
// import { TransactionsData } from '../wallet-screen/transactions/Transactions';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import HistoryFilterContent from '../../../../components/modal-content/history-filter-content/HistoryFilterContent';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import List from '@comp/list/List';
import IconButton from '@comp/icon-button/IconButton';
import ToggleButton from '@comp/toggle-button/ToggleButton';
import ActionModal from '@comp/action-modal/ActionModal';
import NotFound from '@comp/not-found/NotFound';
import InternalError from '@comp/internal-error/InternalError';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear_filter.svg';

/**Main Export */
const HistoryScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
        TabData,
        transactionHistoryData,
        transactionHistoryLoading,
        onRefresh,
        refreshing,
        filterModal,
        setFilterModal,
        setFilterData,
        modalOpen,
        clearFilter,
        hasActiveFilter,
        isError,
    } = useHistoryScreenViewModel();

    /**
     * Render Internal Error Screen when there is an error in fetching data from the api.
     */
    if (isError) return <InternalError />;

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'History',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    enableRefresh: true,
                    isScrollWhenLoading: transactionHistoryLoading,
                    onRefresh: onRefresh,
                    refreshing: refreshing,
                    headerChildren: (
                        <>
                            <IconButton
                                {...{
                                    onPress: modalOpen,
                                }}
                            >
                                <FilterIcon
                                    {...IconProps(17)}
                                    fill={colors.np_primary}
                                />
                            </IconButton>
                            {hasActiveFilter && (
                                <IconButton
                                    {...{
                                        onPress: clearFilter,
                                        btnStyles: styles.np_filter_button,
                                    }}
                                >
                                    <ClearFilterIcon
                                        {...IconProps(16)}
                                        fill={colors.np_error + 'E6'}
                                    />
                                </IconButton>
                            )}
                        </>
                    ),
                    headerBottomContent: (
                        <ToggleButton
                            options={TabData}
                            value={selectedType}
                            onChange={setSelectedType}
                        />
                    ),
                    contentStyle: styles.np_content_container,
                }}
            >
                <View style={styles.np_transactions_list_container}>
                    {transactionHistoryLoading ? (
                        <HistorySkeleton />
                    ) : transactionHistoryData?.data?.length === 0 ? (
                        <NotFound
                            {...{
                                title: 'No transactions found. Your transaction history will appear here once transactions are available',
                                containerStyle: styles.np_not_found_container,
                            }}
                        />
                    ) : (
                        <AnimatedFlatList
                            data={transactionHistoryData?.data || []}
                            keyExtractor={(item) => item?.txnId?.toString()}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => <List Data={item} />}
                            scrollEnabled={false}
                            itemSpacing={15}
                        />
                    )}
                </View>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: filterModal,
                    setIsModalVisible: setFilterModal,
                    header: 'Filter History',
                    onCloseModal: () => setFilterModal(false),
                }}
            >
                <HistoryFilterContent
                    {...{
                        setFilterData,
                        setFilterModal,
                    }}
                />
            </ActionModal>
        </>
    );
};

export default HistoryScreen;
