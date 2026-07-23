/**React Imports */
import React from 'react';

/**Local Import */
import useTrackRequestViewModel from '@viewmodels/content-viewmodels/track-request/useTrackRequestViewModel';
import { TrackRequestScreenStyles as styles } from './styles';
import TicketListSkeleton from './ticket-request-skeleton/TicketRequestSkeleton';
import { colors, IconProps } from '../../../../theme';
import TrackRequestFiletrContent from '../../../../components/modal-content/trackRequest-filter-content/TrackRequestFiletrContent';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import IconButton from '@comp/icon-button/IconButton';
import ActionModal from '@comp/action-modal/ActionModal';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear_filter.svg';
import DataStateWrapper from '@comp/view-state/ViewState';
import NotFound from '@comp/not-found/NotFound';
import ToggleButton from '@comp/toggle-button/ToggleButton';

/**Service */
import SupportRequestData from './SupportRequestData';
import RechargeRequestData from './RechargeRequestData';
// import WithdrawRequestData from './WithdrawRequestData';
import { Text } from 'react-native';

const TrackRequestScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        AllTicketsData,
        isLoading,
        getStatusColor,
        isError,
        onRefresh,
        refreshing,
        modalOpen,
        filterModal,
        setFilterData,
        setFilterModal,
        hasActiveFilter,
        clearFilter,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        ToggleData,
        activeToggle,
        setActiveToggle,
        PagedRechargeRequestData,
        isDataLength,
        // PagedWithdrawRequestData,
    } = useTrackRequestViewModel();

    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Track Request',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    enableRefresh: true,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                    refreshing: refreshing,
                    onRefresh: onRefresh,
                    isScrollWhenLoading: isLoading,
                    onLoadMore: fetchNextPage,
                    loadingMore: isFetchingNextPage,
                    hasNextPage: hasNextPage,
                    headerChildren: (
                        <>
                            {AllTicketsData?.length > 0 && (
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
                            )}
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
                            options={ToggleData}
                            value={activeToggle}
                            onChange={setActiveToggle}
                        />
                    ),
                }}
            >
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    isEmpty={isDataLength}
                    loadingComponent={<TicketListSkeleton />}
                    emptyComponent={
                        <NotFound
                            {...{
                                title: 'No requests found. Create a new request whenever you need assistance, and track its progress here.',
                                containerStyle: styles.np_empty_container,
                            }}
                        />
                    }
                >
                    {activeToggle === 'SUPPORT' ? (
                        <SupportRequestData
                            {...{
                                AllTicketsData,
                                getStatusColor,
                            }}
                        />
                    ) : activeToggle === 'RECHARGE' ? (
                        <RechargeRequestData
                            {...{
                                PagedRechargeRequestData,
                                getStatusColor,
                            }}
                        />
                    ) : (
                        // <WithdrawRequestData
                        //     {...{
                        //         PagedWithdrawRequestData,
                        //         getStatusColor,
                        //     }}
                        // />
                        <Text style={styles.np_empty_text}>
                            Work in progress. The Airpay payment gateway data
                            will be available soon..
                        </Text>
                    )}
                </DataStateWrapper>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: filterModal,
                    setIsModalVisible: setFilterModal,
                    header: 'Filter Track Request',
                    onCloseModal: () => setFilterModal(false),
                }}
            >
                <TrackRequestFiletrContent
                    {...{
                        setFilterData,
                        setFilterModal,
                    }}
                />
            </ActionModal>
        </>
    );
};

export default TrackRequestScreen;
