/**React Imports */
import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

/**Local Import */
import { ContentLayout } from '@layout';
import { NotificationScreenStyles as styles } from './styles';
import { colors, IconProps } from '@theme';
import { formatDate, timeFormatter } from '@utils';
import useNotificationViewModel from '../viewmodel/useNotificationViewModel';
import NotificationSkeleton from './notification-skeleton/NotificationSkeleton';

/**Components */
import { AnimatedFlatList } from '@comp/animated-list';
import ActionModal from '@comp/action-modal';
import Spinner from '@comp/spinner';
import DataStateWrapper from '@comp/view-state';
import NotFound from '@comp/not-found';
import Pulse from '@comp/pulse';
import SwipeableItem from '@comp/swipeable-item';
import ActionInfo from '@comp/action-info';

/**Icons */
import ReadIcon from '@svgs/read-all.svg';
import TrashIcon from '@svgs/trash.svg';
import NotificationIcon from '@svgs/bell-notification.svg';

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
        modalType,
        DeleteSingleNotifiction,
        isDeletePending,
        clearNotification,
        isDeleteAllPending,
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
                    ) : (notification?.data?.length ?? 0) > 0 ? (
                        <TouchableOpacity
                            style={[styles.np_children_box, styles.np_clear]}
                            onPress={() =>
                                openModal(null, 'NOTIFICATION_CLEAR')
                            }
                        >
                            <TrashIcon
                                {...IconProps(16)}
                                fill={colors.np_error}
                            />
                            <Text
                                style={[
                                    styles.np_children_text,
                                    { color: colors.np_error },
                                ]}
                            >
                                clear
                            </Text>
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
                            <SwipeableItem
                                rightActionWidth={82}
                                actionContainerStyle={styles.np_swipe_action}
                                onDelete={() => {
                                    openModal(item, 'NOTIFICATION_DELETE');
                                }}
                                deleteIcon={
                                    <TrashIcon
                                        {...IconProps(18)}
                                        fill={colors.np_white}
                                    />
                                }
                            >
                                <TouchableOpacity
                                    activeOpacity={0.75}
                                    accessibilityRole="button"
                                    accessibilityLabel={`Open notification: ${item.title}`}
                                    style={[
                                        styles.np_notification_card,
                                        !item.read &&
                                            styles.np_notification_card_unread,
                                    ]}
                                    onPress={() =>
                                        openModal(item, 'VIEW_NOTIFICATION')
                                    }
                                >
                                    <View
                                        style={[
                                            styles.np_notification_icon,
                                            !item.read &&
                                                styles.np_notification_icon_unread,
                                        ]}
                                    >
                                        <NotificationIcon
                                            {...IconProps(19)}
                                            fill={colors.np_primary}
                                        />
                                    </View>
                                    <View style={styles.np_notification_copy}>
                                        <View
                                            style={
                                                styles.np_notification_title_row
                                            }
                                        >
                                            <Text
                                                style={[
                                                    styles.np_notification_title,
                                                    !item.read &&
                                                        styles.np_notification_title_unread,
                                                ]}
                                                numberOfLines={1}
                                            >
                                                {item.title}
                                            </Text>
                                            <Text
                                                style={
                                                    styles.np_notification_time
                                                }
                                            >
                                                {timeFormatter(item.createdAt)}
                                            </Text>
                                        </View>
                                        <Text
                                            style={
                                                styles.np_notification_message
                                            }
                                            numberOfLines={2}
                                        >
                                            {item.message}
                                        </Text>
                                    </View>
                                    <View style={styles.np_notification_state}>
                                        {modalType === 'VIEW_NOTIFICATION' &&
                                        readingId === item.notificationId ? (
                                            <Spinner size={16} />
                                        ) : !item.read ? (
                                            <Pulse
                                                size={6}
                                                color={colors.np_primary}
                                            />
                                        ) : null}
                                    </View>
                                </TouchableOpacity>
                            </SwipeableItem>
                        )}
                        scrollEnabled={false}
                        itemSpacing={12}
                    />
                </DataStateWrapper>
            </ContentLayout>
            <ActionModal
                {...{
                    isModalVisible: showModal,
                    setIsModalVisible: setShowModal,
                    header:
                        modalType === 'VIEW_NOTIFICATION'
                            ? notificationData?.title
                            : null,
                    onCloseModal: () => setShowModal(false),
                    isModalCenter:
                        modalType === 'VIEW_NOTIFICATION' ? true : false,
                }}
            >
                {modalType === 'NOTIFICATION_DELETE' ||
                modalType === 'NOTIFICATION_CLEAR' ? (
                    <ActionInfo
                        {...{
                            setIsCloseModal: setShowModal,
                            onClick:
                                modalType === 'NOTIFICATION_DELETE'
                                    ? DeleteSingleNotifiction
                                    : clearNotification,
                            title: `Are you sure you want to ${
                                modalType === 'NOTIFICATION_DELETE'
                                    ? 'delete'
                                    : 'clear all notifications'
                            }?`,
                            description: `You will not be able to undo this action. This will permanently ${
                                modalType === 'NOTIFICATION_DELETE'
                                    ? 'delete'
                                    : 'clear all'
                            }  the notification.`,
                            isLoading:
                                modalType === 'NOTIFICATION_DELETE'
                                    ? isDeletePending
                                    : isDeleteAllPending,
                            btnText:
                                modalType === 'NOTIFICATION_DELETE'
                                    ? 'Delete'
                                    : 'Clear',
                        }}
                    />
                ) : modalType === 'VIEW_NOTIFICATION' ? (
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
                ) : null}
            </ActionModal>
        </>
    );
};

export default NotificationScreen;
