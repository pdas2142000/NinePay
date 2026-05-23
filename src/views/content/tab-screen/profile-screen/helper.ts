import { ms } from '../../../../theme';
import BellIcon from '@svgs/bell.svg';

export const AccountMenuData = [
    {
        id: 1,
        menu: 'Manage Profile',
        size: ms(15),
        icon: BellIcon,
        isLine: true,
        screen: '',
    },
    {
        id: 2,
        menu: 'Notifications',
        size: ms(14),
        icon: BellIcon,
        isLine: true,
        screen: 'NotificationScreen',
    },
    {
        id: 3,
        menu: 'Password & Security',
        size: ms(18),
        icon: BellIcon,
        isLine: false,
        screen: '',
    },
];

export const SupportData = [
    {
        id: 1,
        menu: 'Help Center',
        size: ms(15),
        icon: BellIcon,
        isLine: true,
        screen: '',
    },
    {
        id: 2,
        menu: 'Contact Us',
        size: ms(14),
        icon: BellIcon,
        isLine: false,
        screen: '',
    },
];
