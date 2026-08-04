import React from 'react';
import useTrackRequestSingleScreenViewModel from '../viewmodel/useTrackRequestSingleScreenViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import RequestListData from './request-list-data/RequestListData';
import DataStateWrapper from '@comp/view-state/ViewState';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';
import NotFound from '@comp/not-found/NotFound';
import InternalError from '@comp/internal-error/InternalError';
import { RequestTabType } from '../model/trackRequestSingle.model';
import { View } from 'react-native';
import ListHeader from '@comp/list-header/ListHeader';

const TrackRequestSingleScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        screenName,
        getStatusColor,
        ListData,
        isError,
        isLoading,
        isDataLength,
        type,
    } = useTrackRequestSingleScreenViewModel();

    const renderRequestSection = (title: string, marginTop = 0) => (
        <>
            <View
                style={[
                    styles.np_recharge_header_box,
                    marginTop > 0 && { marginTop },
                ]}
            >
                <ListHeader
                    title={title}
                    onPress={() => {
                        // navigate(...)
                    }}
                    isRightView={(ListData?.length ?? 0) > 3}
                />
            </View>

            <RequestListData
                ListData={ListData?.slice(0, 3) ?? []}
                getStatusColor={getStatusColor}
                type={type as RequestTabType}
            />
        </>
    );

    return (
        <ContentLayout
            screenName={screenName ?? '--'}
            onScroll={onScroll}
            scrollY={scrollY}
            scrollRef={scrollRef}
            contentStyle={
                type === 'RECHARGE'
                    ? styles.np_recharge_container
                    : styles.np_container
            }
            isScreenBack
        >
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={isDataLength}
                errorComponent={<InternalError />}
                loadingComponent={<TicketListSkeleton />}
                emptyComponent={
                    <NotFound
                        title="No requests yet. Create a new request whenever you need assistance."
                        containerStyle={styles.np_empty_container}
                    />
                }
            >
                {type === 'RECHARGE' ? (
                    <View>
                        {renderRequestSection('Online TopUp')}
                        {renderRequestSection('Manual TopUp', 20)}
                    </View>
                ) : (
                    <RequestListData
                        ListData={ListData}
                        getStatusColor={getStatusColor}
                        type={type as RequestTabType}
                    />
                )}
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default TrackRequestSingleScreen;
