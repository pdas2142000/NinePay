import { ms } from '../../../../theme';
import BellIcon from '@svgs/bell-notification.svg';
import ProfileDetailsIcon from '@svgs/user-gear.svg';
import HelpCenterIcon from '@svgs/user-headset.svg';
import ContactUsIcon from '@svgs/phone-call.svg';
import LogoutIcon from '@svgs/logout.svg';
import TrashIcon from '@svgs/trash.svg';

export const AccountMenuData = [
    {
        id: 1,
        menu: 'Profile Details',
        size: ms(15),
        icon: ProfileDetailsIcon,
        isLine: true,
        screen: '',
        navIcon: true,
        type: 'profile',
    },
    {
        id: 2,
        menu: 'Notifications',
        size: ms(14),
        icon: BellIcon,
        isLine: false,
        screen: 'NotificationScreen',
        navIcon: true,
        type: 'notification',
    },
];

export const SupportData = [
    {
        id: 1,
        menu: 'Help Center',
        size: ms(16),
        icon: HelpCenterIcon,
        isLine: true,
        screen: '',
        navIcon: true,
        type: 'help',
    },
    {
        id: 2,
        menu: 'Contact Us',
        size: ms(13),
        icon: ContactUsIcon,
        isLine: false,
        screen: '',
        navIcon: true,
        type: 'contact',
    },
];

export const DangerZoneData = [
    {
        id: 1,
        menu: 'Logout',
        size: ms(15),
        icon: LogoutIcon,
        isLine: true,
        screen: '',
        navIcon: false,
        isDenger: true,
        type: 'logout',
    },
    {
        id: 2,
        menu: 'Delete Account',
        size: ms(15),
        icon: TrashIcon,
        isLine: false,
        screen: '',
        navIcon: false,
        isDenger: true,
        type: 'delete',
    },
];
