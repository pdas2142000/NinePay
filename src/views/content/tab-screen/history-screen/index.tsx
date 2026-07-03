/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import { HistoryScreenStyles as styles } from './styles';
import useHistoryScreenViewModel from '@viewmodels/content-viewmodels/history/useHistoryScreenViewModel';
import { colors, IconProps } from '../../../../theme';
import HistorySkeleton from './history-skeleton/HistorySkeleton';
import { navigate } from '../../../../navigation/navigationService';
import {
    dateFormatter,
    formatWithCommas,
    timeFormatter,
} from '../../../../utils';

/**Components */
import HistoryFilterContent from '../../../../components/modal-content/history-filter-content/HistoryFilterContent';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import IconButton from '@comp/icon-button/IconButton';
import ActionModal from '@comp/action-modal/ActionModal';
import NotFound from '@comp/not-found/NotFound';
import DropdownContent from '../../../../components/modal-content/dropdown-content/DropdownContent';
import DataStateWrapper from '@comp/view-state/ViewState';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear_filter.svg';
import DownIcon from '@svgs/fill-down.svg';
import RupeeIcon from '@svgs/rupee.svg';
import ToggleButton from '@comp/toggle-button/ToggleButton';

/**Main Export */
const HistoryScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        selectedType,
        setSelectedType,
        TabData,
        updatedTransactionHistory,
        transactionHistoryLoading,
        onRefresh,
        refreshing,
        filterModal,
        setFilterModal,
        setFilterData,
        filterData,
        modalOpen,
        clearFilter,
        hasActiveFilter,
        isError,
        modalType,
        HistorySelectionData,
        selectedValue,
        onChange,
        selectedHistoryType,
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
                        <>
                            <TouchableOpacity
                                style={styles.np_toggle_box}
                                activeOpacity={0.8}
                                onPress={() => modalOpen('history_type')}
                            >
                                <Text style={styles.np_toggle_text}>
                                    {selectedHistoryType.toLowerCase() ?? '--'}
                                </Text>
                                <DownIcon
                                    {...IconProps(15)}
                                    fill={colors.np_primary}
                                />
                            </TouchableOpacity>
                            <IconButton
                                {...{
                                    onPress: () => modalOpen('filter'),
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
                    headerBottomContent:
                        selectedHistoryType === 'TRANSACTIONS' ? (
                            <ToggleButton
                                options={TabData}
                                value={selectedType}
                                onChange={setSelectedType}
                            />
                        ) : null,
                    contentStyle: styles.np_content_container,
                }}
            >
                <View style={styles.np_transactions_list_container}>
                    <DataStateWrapper
                        isLoading={transactionHistoryLoading}
                        isError={isError}
                        isEmpty={updatedTransactionHistory?.length === 0}
                        loadingComponent={<HistorySkeleton />}
                        emptyComponent={
                            <NotFound
                                {...{
                                    title: 'No transactions found. Your transaction history will appear here once transactions are available',
                                    containerStyle:
                                        styles.np_not_found_container,
                                }}
                            />
                        }
                    >
                        <AnimatedFlatList
                            data={updatedTransactionHistory || []}
                            keyExtractor={(item) => item?.txnId?.toString()}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => (
                                <ListItem
                                    {...{
                                        onPress: () => {
                                            navigate(
                                                'TransactionDetailsScreen',
                                                {
                                                    Data: item,
                                                },
                                            );
                                        },
                                        data: item,
                                        isLeftBoxShow: true,
                                    }}
                                >
                                    <ListItemData
                                        {...{
                                            title: item?.walletType,
                                            discription: item?.txnCustomId,
                                            lineNo: 1,
                                            type: 'history',
                                            other: `${item?.txnType} ${item?.txnStatus}`,
                                        }}
                                    >
                                        <View style={styles.np_list_right_box}>
                                            <View
                                                style={
                                                    styles.np_amount_box_container
                                                }
                                            >
                                                <View
                                                    style={styles.np_amount_box}
                                                >
                                                    <RupeeIcon
                                                        {...IconProps(10)}
                                                        fill={
                                                            item?.color ??
                                                            colors.np_primary
                                                        }
                                                    />
                                                    <Text
                                                        style={[
                                                            styles.np_amount,
                                                            {
                                                                color:
                                                                    item?.color ??
                                                                    colors.np_primary,
                                                            },
                                                        ]}
                                                    >
                                                        {formatWithCommas(
                                                            item?.amount ?? 0,
                                                        )}
                                                    </Text>
                                                </View>
                                            </View>
                                            <View style={styles.np_issue_box}>
                                                <Text
                                                    style={
                                                        styles.np_issue_date_time
                                                    }
                                                >
                                                    {dateFormatter(
                                                        item?.createdAt,
                                                    )}
                                                </Text>
                                                <View style={styles.np_dot} />
                                                <Text
                                                    style={
                                                        styles.np_issue_date_time
                                                    }
                                                >
                                                    {timeFormatter(
                                                        item?.createdAt,
                                                    )}
                                                </Text>
                                            </View>
                                        </View>
                                    </ListItemData>
                                </ListItem>
                            )}
                            scrollEnabled={false}
                            itemSpacing={15}
                        />
                    </DataStateWrapper>
                </View>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: filterModal,
                    setIsModalVisible: setFilterModal,
                    header:
                        modalType === 'filter'
                            ? 'Filter History'
                            : 'Activity History',
                    onCloseModal: () => setFilterModal(false),
                }}
            >
                {modalType === 'filter' ? (
                    <HistoryFilterContent
                        {...{
                            setFilterData,
                            setFilterModal,
                            filterData,
                        }}
                    />
                ) : (
                    <DropdownContent
                        {...{
                            onChange,
                            setShowRoleModal: setFilterModal,
                            selectItem: selectedValue,
                            options: HistorySelectionData,
                        }}
                    />
                )}
            </ActionModal>
        </>
    );
};

export default HistoryScreen;
