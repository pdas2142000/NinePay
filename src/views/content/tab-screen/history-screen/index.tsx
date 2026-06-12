/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryScreenStyles as styles } from './styles';
import useHistoryScreenViewModel from '../../../../viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import { colors, IconProps } from '../../../../theme';
// import { TransactionsData } from '../wallet-screen/transactions/Transactions';
import HistorySkeleton from './history-skeleton/HistorySkeleton';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { AnimatedFlatList } from '../../../../components/common/animated-list/AnimatedList';
import List from '../../../../components/common/list/List';
import IconButton from '../../../../components/common/icon-button/IconButton';
import ToggleButton from '../../../../components/common/toggle-button/ToggleButton';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ActionModal from '../../../../components/common/action-modal/ActionModal';
import HistoryFilterContent from '../../../../components/modal-content/history-filter-content/HistoryFilterContent';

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
    } = useHistoryScreenViewModel();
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
                        <IconButton
                            {...{
                                onPress: () => {
                                    setFilterModal(true);
                                },
                            }}
                        >
                            <FilterIcon
                                {...IconProps(17)}
                                fill={colors.np_primary}
                            />
                        </IconButton>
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
                {transactionHistoryLoading ? (
                    <HistorySkeleton />
                ) : (
                    <View style={styles.np_transactions_list_container}>
                        <AnimatedFlatList
                            data={transactionHistoryData?.data || []}
                            keyExtractor={(item) => item?.txnId?.toString()}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => <List Data={item} />}
                            scrollEnabled={false}
                            itemSpacing={15}
                        />
                    </View>
                )}
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: filterModal,
                    setIsModalVisible: setFilterModal,
                    header: 'Filter',
                    onCloseModal: () => setFilterModal(false),
                }}
            >
                <HistoryFilterContent />
            </ActionModal>
        </>
    );
};

export default HistoryScreen;
