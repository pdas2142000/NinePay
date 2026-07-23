import { ms } from '../../../../theme';
import BellIcon from '@svgs/bell-notification.svg';
import LockIcon from '@svgs/lock.svg';
import ProfileDetailsIcon from '@svgs/user-gear.svg';
import HelpCenterIcon from '@svgs/user-headset.svg';
import ContactUsIcon from '@svgs/phone-call.svg';
import TicketIcon from '@svgs/help-centre/ticket.svg';
import PrivacyPolicyIcon from '@svgs/privacy-policy.svg';
import RefundIcon from '@svgs/refund.svg';
import TermsCheckIcon from '@svgs/terms-check.svg';

export const AccountMenuData = [
    {
        id: 1,
        menu: 'Details',
        size: ms(15),
        icon: ProfileDetailsIcon,
        isLine: true,
        navIcon: true,
        type: 'profile',
        screenName: 'DetailsScreen',
    },
    {
        id: 2,
        menu: 'Notifications',
        size: ms(14),
        icon: BellIcon,
        isLine: true,
        navIcon: true,
        type: 'notification',
        screenName: 'NotificationScreen',
    },
    {
        id: 2,
        menu: 'App Lock',
        size: ms(17),
        icon: LockIcon,
        isLine: false,
        navIcon: false,
        type: 'app_lock',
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
        navIcon: true,
        type: 'track_request',
        screenName: 'TrackRequestScreen',
    },
    {
        id: 2,
        menu: 'Contact Us',
        size: ms(13),
        icon: ContactUsIcon,
        isLine: false,
        navIcon: true,
        type: 'contact',
        screenName: 'ContactUsScreen',
    },
];

export const LegalData = [
    {
        id: 1,
        menu: 'Terms & Conditions',
        size: ms(16),
        icon: TermsCheckIcon,
        isLine: true,
        navIcon: true,
        type: 'LEGAL_T&C',
        screenName: 'HelpCenterScreen',
    },
    {
        id: 2,
        menu: 'Privacy Policy',
        size: ms(15),
        icon: PrivacyPolicyIcon,
        isLine: true,
        navIcon: true,
        type: 'LEGAL_PP',
        screenName: 'TrackRequestScreen',
    },
    {
        id: 2,
        menu: 'Refund Policy',
        size: ms(15),
        icon: RefundIcon,
        isLine: false,
        navIcon: true,
        type: 'LEGAL_RP',
        screenName: 'ContactUsScreen',
    },
];
