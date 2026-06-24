/**React Imports */
import { Text, View } from 'react-native';
import React from 'react';

/**Local Import */
import useNotification from '@viewmodels/content-viewmodels/notification/useNotificationViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { NotificationScreenStyles as styles } from './styles';
import { colors } from '../../../../theme';
import { formatDate, timeFormatter } from '../../../../utils';
import { NotificationType } from '@models/content-models/notification/notification.model';

/**Components */
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import ListItemData from '@comp/listItem-data/ListItemData';
import ActionModal from '@comp/action-modal/ActionModal';

/**Icons */
import Notification from '@svgs/bell-notification.svg';
import Pulse from '@comp/pluse/Pluse';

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
    } = useNotification();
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
                }}
            >
                <AnimatedFlatList
                    data={Notifications || []}
                    keyExtractor={(item) => item?.id?.toString()}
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
                                    discription: item?.description,
                                    dateTime: timeFormatter(item?.dateTime),
                                }}
                            >
                                {item?.isRead ? (
                                    <Pulse
                                        {...{
                                            color: colors.np_primary,
                                        }}
                                    />
                                ) : null}
                            </ListItemData>
                        </ListItem>
                    )}
                    scrollEnabled={false}
                    itemSpacing={15}
                />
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
                            notificationData?.dateTime,
                            'Do MMMM YYYY [at] h:mm A',
                        )}
                    </Text>
                    <Text style={styles.np_modal_desc}>
                        {notificationData?.description}
                    </Text>
                </View>
            </ActionModal>
        </>
    );
};

export default NotificationScreen;

const Notifications: NotificationType[] = [
    {
        id: 'NTF001',
        title: 'Payment Successful',
        description:
            'Your payment has been processed successfully. Thank you for your purchase.',
        dateTime: '2026-06-24T08:45:00Z',
        isRead: true,
        Icon: Notification,
    },
    {
        id: 'NTF002',
        title: 'Profile Updated',
        description: 'Your profile information has been updated successfully.',
        dateTime: '2026-06-23T20:10:00Z',
        isRead: true,
        Icon: Notification,
    },
    {
        id: 'NTF003',
        title: 'Password Changed',
        description: 'Your account password was changed successfully.',
        dateTime: '2026-06-23T16:30:00Z',
        isRead: true,
        Icon: Notification,
    },
    {
        id: 'NTF004',
        title: 'Maintenance Notice',
        description:
            'Scheduled maintenance will take place tonight from 11:00 PM to 1:00 AM.',
        dateTime: '2026-06-22T19:00:00Z',
        isRead: false,
        Icon: Notification,
    },
    {
        id: 'NTF005',
        title: 'Welcome to the App',
        description:
            'Thanks for joining us! Explore the features and get started today.',
        dateTime: '2026-06-22T09:15:00Z',
        isRead: false,
        Icon: Notification,
    },
];
