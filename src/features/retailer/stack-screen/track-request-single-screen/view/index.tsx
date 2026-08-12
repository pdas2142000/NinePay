import React from 'react';
import useTrackRequestSingleScreenViewModel from '../viewmodel/useTrackRequestSingleScreenViewModel';
import { ContentLayout } from '@layout';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import RequestListData from './request-list-data/RequestListData';
import DataStateWrapper from '@comp/view-state';
import TicketListSkeleton from '../../track-request-screen/view/ticket-request-skeleton/TicketRequestSkeleton';
import NotFound from '@comp/not-found';
import InternalError from '@comp/internal-error';
import { RequestTabType } from '../model/trackRequestSingle.model';
import { Text, TouchableOpacity, View } from 'react-native';
import { navigate } from '@navigation/navigationService';
import { colors, IconProps } from '@theme';
import RightIcon from '@svgs/angle-right.svg';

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
                    <View style={styles.np_heading_accent} />
                    <View style={styles.np_heading_copy}>
                        <Text style={styles.np_section_title}>{title}</Text>
                        <Text style={styles.np_section_caption}>
                            {data.length}{' '}
                            {data.length === 1 ? 'transaction' : 'transactions'}
                        </Text>
                    </View>
                    {data.length > 5 && (
                        <TouchableOpacity
                            activeOpacity={0.7}
                            style={styles.np_view_all_button}
                            onPress={() =>
                                navigate('TopupListScreen', {
                                    type: headerType,
                                })
                            }
                            accessibilityRole="button"
                            accessibilityLabel={`View all ${title}`}
                        >
                            <Text style={styles.np_view_all_text}>
                                View All
                            </Text>
                            <RightIcon
                                {...IconProps(13)}
                                fill={colors.np_primary}
                            />
                        </TouchableOpacity>
                    )}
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
