import { ms } from '../../../../theme';
import BellIcon from '@svgs/bell-notification.svg';
import ProfileDetailsIcon from '@svgs/user-gear.svg';
import HelpCenterIcon from '@svgs/user-headset.svg';
import ContactUsIcon from '@svgs/phone-call.svg';
import TicketIcon from '@svgs/help-centre/ticket.svg';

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
        screenName: '',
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
        screenName: '',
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
        screenName: 'HelpCenterScreen',
    },
    {
        id: 2,
        menu: 'Track Requests',
        size: ms(15),
        icon: TicketIcon,
        isLine: true,
        screen: '',
        navIcon: true,
        type: 'track_request',
        // screenName: 'TrackRequestScreen',
        screenName: 'TrackRequestSingleScreen',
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
        screenName: '',
    },
];
