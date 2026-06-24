/**React Imports */
import React from 'react';

/**Local Import */
import useTrackRequestViewModel from '../../../../viewmodels/content-viewmodels/track-request/useTrackRequestViewModel';
import { TrackRequestScreenStyles as styles } from './styles';
import TicketListSkeleton from './ticket-request-skeleton/TicketRequestSkeleton';
import { colors, IconProps } from '../../../../theme';
import TrackRequestFiletrContent from '../../../../components/modal-content/trackRequest-filter-content/TrackRequestFiletrContent';
import { navigate } from '../../../../navigation/navigationService';

/**Components */
import ContentLayout from '../../../../components/layout/content-layout/ContentLayout';
import InternalError from '@comp/internal-error/InternalError';
import IconButton from '@comp/icon-button/IconButton';
import ActionModal from '@comp/action-modal/ActionModal';
import ListItem from '@comp/list-item/ListItem';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';

/**Icons */
import FilterIcon from '@svgs/filter.svg';
import ClearFilterIcon from '@svgs/clear_filter.svg';
import ListItemData from '@comp/listItem-data/ListItemData';
import PluseButton from '@comp/pluse-button/PluseButton';
import { formatDate, formatText } from '../../../../utils';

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
                    <AnimatedFlatList
                        data={AllTicketsData || []}
                        keyExtractor={(item) => item?.ticketId?.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <ListItem
                                {...{
                                    onPress: () => {
                                        navigate('TrackRequestSingleScreen', {
                                            id: item?.ticketId,
                                            ref: item?.ticketRef,
                                        });
                                    },
                                }}
                            >
                                <ListItemData
                                    {...{
                                        title: formatText(item?.category),
                                        discription: formatText(
                                            item?.subCategory,
                                        ),
                                        dateTime: formatDate(
                                            item?.createdAt,
                                            'Do MMMM YYYY',
                                        ),
                                    }}
                                >
                                    <PluseButton
                                        {...{
                                            color: getStatusColor(item?.status),
                                            value: formatText(item?.status),
                                        }}
                                    />
                                </ListItemData>
                            </ListItem>
                        )}
                        scrollEnabled={false}
                        itemSpacing={15}
                    />
                )}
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

// <View key={index} style={styles.np_content}>
//     <View style={styles.np_list_left_box}>
//         <View
//             style={
//                 styles.np_list_left_inner_box
//             }
//         >
//             <Text
//                 style={styles.np_list_left_text}
//             >
//                 {item?.category?.toLowerCase() ??
//                     ''}
//             </Text>
//             <View style={styles.np_dot} />
//             <Text
//                 style={[
//                     styles.np_list_left_text,
//                     styles.np_date,
//                 ]}
//             >
//                 {dateFormatter(item?.createdAt)}
//             </Text>
//         </View>
//         <Text
//             style={styles.np_list_discription}
//         >
//             {formatText(item?.subCategory)}
//         </Text>
//     </View>
//     <PluseButton
//         {...{
//             color: getStatusColor(item?.status),
//             value: formatText(item?.status),
//         }}
//     />
// </View>
