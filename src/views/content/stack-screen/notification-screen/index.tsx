/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import ContentLayout from '@layout/content-layout/ContentLayout';
import { NotificationScreenStyles as styles } from './styles';
import { colors, IconProps } from '../../../../theme';
import { formatDate, timeFormatter } from '../../../../utils';
import useNotificationViewModel from '@viewmodels/content-viewmodels/notification/useNotificationViewModel';
import NotificationSkeleton from './notification-skeleton/NotificationSkeleton';

/**Components */
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import ActionModal from '@comp/action-modal/ActionModal';
import Spinner from '@comp/spinner/Spinner';
import DataStateWrapper from '@comp/view-state/ViewState';
import NotFound from '@comp/not-found/NotFound';

/**Icons */
import Pulse from '@comp/pluse/Pluse';
import ReadIcon from '@svgs/read-all.svg';

/**Main Export */
const NotificationScreen: React.FC = () => {
    const {
        onScroll,
        scrollRef,
        scrollY,
        notificationData,
        openModal,
        setShowModal,
        showModal,
        isError,
        isLoading,
        onRefresh,
        refreshing,
        notification,
        ReadAll,
        readAllPending,
        hasUnreadNotifications,
        readingId,
    } = useNotificationViewModel();
    return (
        <>
            <ContentLayout
                {...{
                    screenName: 'Notification',
                    onScroll: onScroll,
                    scrollY: scrollY,
                    scrollRef: scrollRef,
                    contentStyle: styles.np_container,
                    isScreenBack: true,
                    enableRefresh: true,
                    onRefresh: onRefresh,
                    refreshing: refreshing,
                    isScrollWhenLoading: isLoading,
                    headerChildren: hasUnreadNotifications ? (
                        <TouchableOpacity
                            style={styles.np_children_box}
                            onPress={ReadAll}
                        >
                            {readAllPending ? (
                                <Spinner
                                    {...{
                                        size: 20,
                                    }}
                                />
                            ) : (
                                <>
                                    <ReadIcon
                                        {...IconProps(16)}
                                        fill={colors.np_primary}
                                    />
                                    <Text style={styles.np_children_text}>
                                        Read All
                                    </Text>
                                </>
                            )}
                        </TouchableOpacity>
                    ) : null,
                }}
            >
                <DataStateWrapper
                    isLoading={isLoading}
                    isError={isError}
                    isEmpty={notification?.data?.length === 0}
                    loadingComponent={<NotificationSkeleton />}
                    emptyComponent={
                        <NotFound
                            {...{
                                title: "You don't have any notifications yet. We'll notify you here whenever there's something important for your attention.",
                                containerStyle: styles.np_empty_container,
                            }}
                        />
                    }
                >
                    <AnimatedFlatList
                        data={notification?.data || []}
                        keyExtractor={(item) =>
                            item?.notificationId?.toString()
                        }
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <ListItem
                                {...{
                                    onPress: () => {
                                        openModal(item);
                                    },
                                    isLeftBoxShow: true,
                                    data: item,
                                }}
                            >
                                <ListItemData
                                    {...{
                                        title: item?.title,
                                        discription: item?.message,
                                        dateTime: timeFormatter(
                                            item?.createdAt,
                                        ),
                                    }}
                                >
                                    {readingId === item.notificationId ? (
                                        <Spinner size={16} />
                                    ) : !item.read ? (
                                        <Pulse color={colors.np_primary} />
                                    ) : null}
                                </ListItemData>
                            </ListItem>
                        )}
                        scrollEnabled={false}
                        itemSpacing={15}
                    />
                </DataStateWrapper>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    header: notificationData?.title ?? '',
                    onCloseModal: () => setShowModal(false),
                    isModalCenter: true,
                }}
            >
                <View style={styles.np_modal_content}>
                    <Text style={styles.np_date}>
                        {formatDate(
                            notificationData?.createdAt,
                            'Do MMMM YYYY [at] h:mm A',
                        )}
                    </Text>
                    <Text style={styles.np_modal_desc}>
                        {notificationData?.message}
                    </Text>
                </View>
            </ActionModal>
        </>
    );
};

export default NotificationScreen;
