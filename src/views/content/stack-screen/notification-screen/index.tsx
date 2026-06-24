/**React Imports */
import { Text } from 'react-native';
import React from 'react';

/**Local Import */
import useNotification from '@viewmodels/content-viewmodels/notification/useNotificationViewModel';
import ContentLayout from '@layout/content-layout/ContentLayout';
import { NotificationScreenStyles as styles } from './styles';
import { AnimatedFlatList } from '@comp/animated-list/AnimatedList';
import ListItem from '@comp/list-item/ListItem';
import Notification from '@svgs/bell-notification.svg';

const NotificationScreen: React.FC = () => {
    const { onScroll, scrollRef, scrollY } = useNotification();
    return (
        <ContentLayout
            {...{
                screenName: 'Notification',
                onScroll: onScroll,
                scrollY: scrollY,
                scrollRef: scrollRef,
                contentStyle: styles.np_container,
                isScreenBack: true,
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
                                console.log('Helo');
                            },
                            isLeftBoxShow: true,
                            data: item,
                        }}
                    >
                        {/* <ListItemData
                            {...{
                                item,
                                getStatusColor,
                            }}
                        /> */}
                        <Text>helo</Text>
                    </ListItem>
                )}
                scrollEnabled={false}
                itemSpacing={15}
            />
        </ContentLayout>
    );
};

export default NotificationScreen;

type NotificationType = {
    id: string;
    title: string;
    description: string;
    dateTime: string;
    isRead: boolean;
    Icon: React.ComponentType;
};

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
        isRead: false,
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
        isRead: true,
        Icon: Notification,
    },
];
