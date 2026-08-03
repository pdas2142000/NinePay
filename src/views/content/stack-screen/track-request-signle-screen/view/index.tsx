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
    return (
        <ContentLayout
            {...{
                screenName: screenName ?? '--',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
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
                        {...{
                            title: 'No requests yet. Create a new request whenever you need assistance.',
                            containerStyle: styles.np_empty_container,
                        }}
                    />
                }
            >
                <RequestListData
                    {...{
                        ListData,
                        getStatusColor,
                        type: type as RequestTabType,
                    }}
                />
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default TrackRequestSingleScreen;
