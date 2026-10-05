/**
 * React Imports
 */
import { Linking } from 'react-native';

/**
 * Local Imports
 */
import { navigate } from '@navigation/navigationService';

/**
 * Icons
 */
import BellIcon from '@svgs/bell-notification.svg';
import LockIcon from '@svgs/lock.svg';
import ProfileDetailsIcon from '@svgs/user-gear.svg';
import HelpCenterIcon from '@svgs/user-headset.svg';
import ContactUsIcon from '@svgs/phone-call.svg';
import TicketIcon from '@svgs/help-center/ticket.svg';
import PrivacyPolicyIcon from '@svgs/privacy-policy.svg';
import RefundIcon from '@svgs/refund.svg';
import TermsCheckIcon from '@svgs/terms-check.svg';
import SettlementPolicyIcon from '@svgs/settlement-policy.svg';
import DocumentIcon from '@svgs/document-fill.svg';
import BankIcon from '@svgs/dmt.svg';
import SocialLinksIcon from '@svgs/share.svg';
import PasswordIcon from '@svgs/password.svg';

/**
 * Styles
 */
import { ms } from '@theme';

export const AccountMenuData = [
    {
        id: 1,
        menu: 'Account Details',
        size: ms(15),
        icon: ProfileDetailsIcon,
        isLine: true,
        navIcon: true,
        type: 'profile',
        onClickButton: () => {
            navigate('AccountDetailsScreen');
        },
    },
    {
        id: 2,
        menu: 'Bank Accounts Details',
        size: ms(14),
        icon: BankIcon,
        isLine: true,
        navIcon: true,
        type: 'document',
        onClickButton: () => {
            navigate('BankDetailsScreen');
        },
    },
    {
        id: 3,
        menu: 'My Certificates',
        size: ms(14),
        icon: DocumentIcon,
        isLine: true,
        navIcon: true,
        type: 'document',
        onClickButton: () => {
            navigate('MyCertificatesScreen');
        },
    },
    {
        id: 4,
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
        id: 5,
        menu: 'Change Password',
        size: ms(18),
        icon: PasswordIcon,
        isLine: true,
        navIcon: true,
        type: 'change_password',
        onClickButton: () => {
            navigate('ProfileChangePasswordScreen');
        },
    },
    {
        id: 6,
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
        id: 3,
        menu: 'Contact Us',
        size: ms(13),
        icon: ContactUsIcon,
        isLine: true,
        navIcon: true,
        type: 'contact',
        onClickButton: () => {
            navigate('ContactUsScreen');
        },
    },
    {
        id: 4,
        menu: 'Social Media Links',
        size: ms(15),
        icon: SocialLinksIcon,
        isLine: false,
        navIcon: true,
        type: 'social_links',
        onClickButton: () => {
            navigate('SocialLinksScreen');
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
