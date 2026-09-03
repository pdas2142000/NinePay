/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Import */
import { navigate } from '@navigation/navigationService';
import RequestListData from './request-list-data/RequestListData';
import { RequestTabType } from '../model/trackRequestSingle.model';
import useTrackRequestSingleScreenViewModel from '../viewmodel/useTrackRequestSingleScreenViewModel';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';

/**Components */
import NotFound from '@comp/not-found';
import { ContentLayout } from '@layout';
import DataStateWrapper from '@comp/view-state';
import InternalError from '@comp/internal-error';
import SectionHeader from '@comp/section-header';

/**Styles */
import { TrackRequestSingleScreenStyles as styles } from './styles';

/** Main Export */
const TrackRequestSingleScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        screenName,
        getStatusColor,
        getStatusText,
        ListData,
        isError,
        isLoading,
        isDataLength,
        type,

        /**menual data */
        manualData,
        manualLoading,
        manualError,

        /**online data */
        onlineData,
        onlineLoading,
        onlineError,

        /**Support */
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        /**Refetch */
        refreshing,
        onRefresh,
    } = useTrackRequestSingleScreenViewModel();

    const renderRechargeSection = (
        title: string,
        data: any[],
        loading: boolean,
        error: boolean,
        marginTop = 0,
        headerType: string,
    ) => {
        if (data.length === 0) {
            return null;
        }

        return (
            <View style={{ marginTop }}>
                <View style={styles.np_recharge_header_box}>
                    <SectionHeader
                        title={title}
                        subtitle={
                            headerType === 'online'
                                ? 'Payments made through the online gateway'
                                : 'Bank transfer and deposit requests'
                        }
                        showAction={data.length > 5}
                        onActionPress={() =>
                            navigate('TopupListScreen', { type: headerType })
                        }
                    />
                </View>
                <DataStateWrapper
                    isLoading={loading}
                    isError={error}
                    isEmpty={!loading && data.length === 0}
                    loadingComponent={<TicketListSkeleton />}
                    errorComponent={<InternalError />}
                    emptyComponent={
                        <NotFound
                            title="No requests found."
                            containerStyle={styles.np_empty_container}
                        />
                    }
                >
                    <RequestListData
                        ListData={data.slice(0, 5)}
                        getStatusColor={getStatusColor}
                        getStatusText={getStatusText}
                        type={type as RequestTabType}
                        headerType={headerType}
                    />
                </DataStateWrapper>
            </View>
        );
    };

    return (
        <ContentLayout
            {...{
                screenName: screenName ?? '--',
                onScroll,
                scrollY,
                scrollRef,
                contentStyle:
                    type === 'RECHARGE'
                        ? styles.np_recharge_container
                        : styles.np_container,
                isScreenBack: true,
                onLoadMore: fetchNextPage,
                hasNextPage,
                loadingMore: isFetchingNextPage,
                isScrollWhenLoading: isLoading,
                enableRefresh: true,
                refreshing,
                onRefresh,
            }}
        >
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={isDataLength}
                errorComponent={<InternalError />}
                loadingComponent={<TicketListSkeleton />}
                emptyComponent={
                    <NotFound
                        title={
                            type === 'RECHARGE'
                                ? 'No recharge transactions found.'
                                : type === 'WITHDRAWAL'
                                ? 'No withdrawal requests found.'
                                : 'No requests yet. Create a new request whenever you need assistance.'
                        }
                        containerStyle={styles.np_empty_container}
                    />
                }
            >
                {type === 'RECHARGE' ? (
                    <View>
                        <>
                            {renderRechargeSection(
                                'Online Recharge',
                                onlineData,
                                onlineLoading,
                                onlineError,
                                0,
                                'online',
                            )}

                            {renderRechargeSection(
                                'Offline Recharge',
                                manualData,
                                manualLoading,
                                manualError,
                                20,
                                'manual',
                            )}
                        </>
                    </View>
                ) : (
                    <RequestListData
                        ListData={ListData}
                        getStatusColor={getStatusColor}
                        getStatusText={getStatusText}
                        type={type as RequestTabType}
                    />
                )}
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default TrackRequestSingleScreen;
