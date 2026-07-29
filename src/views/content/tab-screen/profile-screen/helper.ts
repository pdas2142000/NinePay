/**
 * React Imports
 */
import { Linking } from 'react-native';

/**
 * Local Imports
 */
import { ms } from '../../../../theme';
import { navigate } from '../../../../navigation/navigationService';

/**
 * Icons
 */
import BellIcon from '@svgs/bell-notification.svg';
import LockIcon from '@svgs/lock.svg';
import ProfileDetailsIcon from '@svgs/user-gear.svg';
import HelpCenterIcon from '@svgs/user-headset.svg';
import ContactUsIcon from '@svgs/phone-call.svg';
import TicketIcon from '@svgs/help-centre/ticket.svg';
import PrivacyPolicyIcon from '@svgs/privacy-policy.svg';
import RefundIcon from '@svgs/refund.svg';
import TermsCheckIcon from '@svgs/terms-check.svg';
import SettlementPolicyIcon from '@svgs/settlement-policy.svg';
import DocumentIcon from '@svgs/document-fill.svg';

export const AccountMenuData = [
    {
        id: 1,
        menu: 'Details',
        size: ms(15),
        icon: ProfileDetailsIcon,
        isLine: true,
        navIcon: true,
        type: 'profile',
        onClickButton: () => {
            navigate('DetailsScreen');
        },
    },
    {
        id: 2,
        menu: 'Notifications',
        size: ms(14),
        icon: BellIcon,
        isLine: true,
        navIcon: true,
        type: 'notification',

        onClickButton: () => {
            navigate('NotificationScreen');
        },
    },
    {
        id: 3,
        menu: 'Documents',
        size: ms(14),
        icon: DocumentIcon,
        isLine: true,
        navIcon: true,
        type: 'document',

        onClickButton: () => {
            navigate('DocumentScreen');
        },
    },
    // {
    //     id: 3,
    //     menu: 'Payment Status',
    //     size: ms(14),
    //     icon: DocumentIcon,
    //     isLine: true,
    //     navIcon: true,
    //     type: 'document',
    //     onClickButton: () => {
    //         navigate('PaymentStatusScreen');
    //     },
    // },
    {
        id: 4,
        menu: 'App Lock',
        size: ms(16),
        icon: LockIcon,
        isLine: false,
        navIcon: false,
        type: 'app_lock',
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
        onClickButton: () => {
            navigate('HelpCenterScreen');
        },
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
        onClickButton: () => {
            navigate('TrackRequestScreen');
        },
    },
    {
        id: 2,
        menu: 'Contact Us',
        size: ms(13),
        icon: ContactUsIcon,
        isLine: false,
        navIcon: true,
        type: 'contact',
        onClickButton: () => {
            navigate('ContactUsScreen');
        },
    },
];

export const LegalData = [
    {
        id: 1,
        menu: 'Terms & Conditions',
        size: ms(15),
        icon: TermsCheckIcon,
        isLine: true,
        navIcon: true,
        type: 'LEGAL_T&C',
        onClickButton: () => {
            Linking.openURL('https://ninepay.in/terms-and-conditions/');
        },
    },
    {
        id: 2,
        menu: 'Privacy Policy',
        size: ms(14),
        icon: PrivacyPolicyIcon,
        isLine: true,
        navIcon: true,
        type: 'LEGAL_PP',
        onClickButton: () => {
            Linking.openURL('https://ninepay.in/privacy-policy/');
        },
    },
    {
        id: 3,
        menu: 'Refund and Cancellation Policy',
        size: ms(15),
        icon: RefundIcon,
        isLine: true,
        navIcon: true,
        type: 'LEGAL_RP',
        onClickButton: () => {
            Linking.openURL(
                'https://ninepay.in/refund-and-cancellation-policy/',
            );
        },
    },
    {
        id: 4,
        menu: 'Settlement Policy',
        size: ms(15),
        icon: SettlementPolicyIcon,
        isLine: false,
        navIcon: true,
        type: 'LEGAL_RP',
        onClickButton: () => {
            Linking.openURL('https://ninepay.in/settlement-policy/');
        },
    },
];
