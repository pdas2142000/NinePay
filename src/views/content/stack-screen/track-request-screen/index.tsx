import { View, Text } from 'react-native';
import React from 'react';
import useTrackRequestViewModel from '../../../../viewmodels/content-viewmodels/track-request/useTrackRequestViewModel';
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import { TrackRequestScreenStyles as styles } from './styles';
import PluseButton from '@comp/pluse-button/PluseButton';
import { dateFormatter, formatText } from '../../../../utils';
import TicketListSkeleton from './ticket-request-skeleton/TicketRequestSkeleton';
import InternalError from '@comp/internal-error/InternalError';
import IconButton from '@comp/icon-button/IconButton';
import { colors, IconProps } from '../../../../theme';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear_filter.svg';
import ActionModal from '@comp/action-modal/ActionModal';
import TrackRequestFiletrContent from '../../../../components/modal-content/trackRequest-filter-content/TrackRequestFiletrContent';
import { SupportTicket } from '../../../../models/content-models/track-request/trackRequest.model';
// import ListItem from '@comp/list-item/ListItem';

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
                }}
            >
                {isLoading ? (
                    <TicketListSkeleton />
                ) : isError ? (
                    <InternalError />
                ) : (
                    AllTicketsData?.map(
                        (item: SupportTicket, index: number) => {
                            return (
                                <View key={index} style={styles.np_content}>
                                    <View style={styles.np_list_left_box}>
                                        <View
                                            style={
                                                styles.np_list_left_inner_box
                                            }
                                        >
                                            <Text
                                                style={styles.np_list_left_text}
                                            >
                                                {item?.category?.toLowerCase() ??
                                                    ''}
                                            </Text>
                                            <View style={styles.np_dot} />
                                            <Text
                                                style={[
                                                    styles.np_list_left_text,
                                                    styles.np_date,
                                                ]}
                                            >
                                                {dateFormatter(item?.createdAt)}
                                            </Text>
                                        </View>
                                        <Text
                                            style={styles.np_list_discription}
                                        >
                                            {formatText(item?.subCategory)}
                                        </Text>
                                    </View>
                                    <PluseButton
                                        {...{
                                            color: getStatusColor(item?.status),
                                            value: formatText(item?.status),
                                        }}
                                    />
                                </View>
                            );
                        },
                    )
                )}
                {/* <ListItem /> */}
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
