import React, { useMemo } from 'react';
import useTopuplistViewmodel from '../viewmodel/useTopuplistViewmodel';
import { TopupListScreenStyles as styles } from './styles';
import ContentLayout from '@layout/content-layout/ContentLayout';
import DataStateWrapper from '@comp/view-state/ViewState';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';
import InternalError from '@comp/internal-error/InternalError';
import NotFound from '@comp/not-found/NotFound';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import { navigate } from '../../../../../navigation/navigationService';
import ListItemData from '@comp/listItem-data/ListItemData';
import { formatDate, formatText } from '../../../../../utils';
import PluseButton from '@comp/pluse-button/PluseButton';
import TopupFilter from './TopupFilter';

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
    } = useTopuplistViewmodel();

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
                    keyExtractor={(_, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        return (
                            <ListItem
                                {...{
                                    onPress: () => {
                                        navigate('TrackDetailsScreen', {
                                            id:
                                                item?.orderId ??
                                                item?.rechargeRequestId,
                                            type: 'RECHARGE',
                                            headerType: type,
                                        });
                                    },
                                }}
                            >
                                <ListItemData
                                    {...{
                                        title: formatText(
                                            item?.chmod ?? item?.paymentMode,
                                        ).toUpperCase(),

                                        discription: formatText(
                                            item?.orderId ??
                                                item?.customeRechargeRequestId,
                                        ).toUpperCase(),

                                        other: formatDate(
                                            item?.createdAt,
                                            'Do MMMM YYYY',
                                        ),
                                    }}
                                >
                                    <PluseButton
                                        {...{
                                            color: getStatusColor(
                                                item?.status ??
                                                    item?.transactionPaymentStatus,
                                            ),
                                            value: getStatusText(
                                                item?.status ??
                                                    item?.transactionPaymentStatus,
                                            ),
                                        }}
                                    />
                                </ListItemData>
                            </ListItem>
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
