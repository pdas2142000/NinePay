/**Screens*/
import ChangePasswordScreen from '@features/auth/change-password-screen/view';
import ForgotScreen from '@features/auth/forgot-screen/view';
import LoginScreen from '@features/auth/login-screen/view';
import HomeScreen from '@features/retailer/tab-screen/home-screen/view';
import SetNewPasswordScreen from '@features/auth/set-new-password-screen/view';
import ServicesScreen from '@features/retailer/tab-screen/services-screen/view';
import ProfileScreen from '@features/retailer/tab-screen/profile-screen/view';
import WalletScreen from '@features/retailer/tab-screen/wallet-screen/view';
import SetupYourWalletScreen from '@features/retailer/stack-screen/setup-your-wallet-screen/view';
import HistoryScreen from '@features/retailer/tab-screen/history-screen/view';
import HelpCenterScreen from '@features/retailer/stack-screen/help-center-screen/view';
import WalletOptionsScreen from '@features/retailer/stack-screen/wallet-options-screen/view';
import AddMoneyOfflineScreen from '@features/retailer/stack-screen/add-money-offline-screen/view';
import WithdrawMoneyOfflineScreen from '@features/retailer/stack-screen/withdraw-money-offline-screen/view';
import ContactUsScreen from '@features/retailer/stack-screen/contact-us-screen/view';
import SocialLinksScreen from '@features/retailer/stack-screen/social-links-screen/view';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import NotificationScreen from '@features/retailer/stack-screen/notification-screen/view';
import BankDetailsScreen from '@features/retailer/stack-screen/bank-details-screen/view';
import AddNewBankAccountScreen from '@features/retailer/stack-screen/add-new-bank-account-screen/view';

//Distributor
import DistributorHomeScreen from '@features/distributor/tab-screen/home-screen';
import DistributorProfileScreen from '@features/distributor/tab-screen/profile-screen';

/**
 * Components
 */
import ThankYouScreen from '@comp/thank-you-screen';
import WorkInProgress from '@comp/work-in-progress';

/**Types*/
import {
    AuthScreenConfig,
    BottomScreenType,
    MainScreenConfig,
} from './stack-navigation/navigationConfig.types';

/**Local Imports */
import { ms } from '@theme';
import { BottomNavigation } from './tab-navigation';

/**Icons */
import HomeIcon from '@svgs/home.svg';
import HomeActiveIcon from '@svgs/active-home.svg';
import ServiceIcon from '@svgs/service.svg';
import ServiceActiveIcon from '@svgs/service-active.svg';
import WalletIcon from '@svgs/wallet.svg';
import HistoryIcon from '@svgs/history.svg';
import HistoryActiveIcon from '@svgs/history-active.svg';
import ProfileIcon from '@svgs/user.svg';
import ProfileActiveIcon from '@svgs/user-active.svg';
import RequestIcon from '@svgs/help-center/ticket.svg';
import WelcomeScreen from '@features/onboarding/welcome-screen/view';
import AddMoneyOnline from '@features/retailer/stack-screen/add-money-online-screen/view';
import VerifyScreen from '@features/auth/register-screen/view/verify-screen';
import SetRolesScreen from '@features/auth/register-screen/view/set-roles-screen';
import VerifyOtpScreen from '@features/auth/register-screen/view/verify-otp-screen';
import PaymentStatusScreen from '@features/retailer/stack-screen/payment-status-screen/view';
import GatewayWebview from '@features/retailer/stack-screen/gateway-webview-screen/view';
import TransactionHistoryScreen from '@features/retailer/stack-screen/transaction-history-screen/view';
import TrackRequestScreen from '@features/retailer/stack-screen/track-request-screen/view';
import TrackRequestSingleScreen from '@features/retailer/stack-screen/track-request-single-screen/view';
import TrackDetailsScreen from '@features/retailer/stack-screen/track-details-screen/view';
import WalletTransactionsScreen from '@features/retailer/stack-screen/wallet-transactions-screen/view';
import HistoryDetailsScreen from '@features/retailer/stack-screen/history-details-screen/view';
import TopupListScreen from '@features/retailer/stack-screen/topup-list-screen/view';
import NinepayPaymentServiceScreen from '@features/retailer/stack-screen/sub-service-sections/ninepay-payment-service-screen/view';
import AllSubServicesScreen from '@features/retailer/stack-screen/sub-service-sections/all-sub-services-screen/view';
import RechargeFinalFormScreen from '@features/retailer/stack-screen/sub-service-sections/recharge-final-form-screen/view';
import BbpsBillerScreen from '@features/retailer/stack-screen/bbps-service-stack/bbps-biller-screen/view';
import BbpsFinalFormScreen from '@features/retailer/stack-screen/bbps-service-stack/bbps-final-form-screen/view';
import BbpsBillDetailsScreen from '@features/retailer/stack-screen/bbps-service-stack/bbps-bill-details-screen/view';
import AccountDetailsScreen from '@features/retailer/stack-screen/account-details-screen/view';
import MyCertificatesScreen from '@features/retailer/stack-screen/my-certificates-screen/view';
import RaiseComplaintScreen from '@features/retailer/stack-screen/raise-complaint-screen/view';
import ProfileChangePasswordScreen from '@features/retailer/stack-screen/profile-change-password-screen/view';

const defaultScreenOptions: NativeStackNavigationOptions = {
    animation: 'simple_push',
};

const AuthStackScreens = [
    ['WelcomeScreen', WelcomeScreen],
    ['LoginScreen', LoginScreen],
    ['ForgotScreen', ForgotScreen],
    ['ThankYouScreen', ThankYouScreen],
    ['ChangePasswordScreen', ChangePasswordScreen],
    ['SetNewPasswordScreen', SetNewPasswordScreen],
    ['ContactUsScreen', ContactUsScreen],
    ['VerifyScreen', VerifyScreen],
    ['SetRolesScreen', SetRolesScreen],
    ['VerifyOtpScreen', VerifyOtpScreen],
] as const;

/**
 * Auth stack Screens
 */
export const AuthScreens: AuthScreenConfig[] = AuthStackScreens.map(
    ([name, component]) => ({
        name,
        component,
        options: defaultScreenOptions,
    }),
);

const MainStackScreens = [
    ['BottomNavigation', BottomNavigation],
    ['WorkInProgress', WorkInProgress],
    ['SetupYourWalletScreen', SetupYourWalletScreen],
    ['BankDetailsScreen', BankDetailsScreen],
    ['AddNewBankAccountScreen', AddNewBankAccountScreen],
    ['ThankYouScreen', ThankYouScreen],
    ['HelpCenterScreen', HelpCenterScreen],
    ['WalletOptionsScreen', WalletOptionsScreen],
    ['AddMoneyOfflineScreen', AddMoneyOfflineScreen],
    ['WithdrawMoneyOfflineScreen', WithdrawMoneyOfflineScreen],
    ['AddMoneyOnline', AddMoneyOnline],
    ['TrackRequestScreen', TrackRequestScreen],
    ['TrackRequestSingleScreen', TrackRequestSingleScreen],
    ['TrackDetailsScreen', TrackDetailsScreen],
    ['ContactUsScreen', ContactUsScreen],
    ['NotificationScreen', NotificationScreen],
    ['SocialLinksScreen', SocialLinksScreen],
    ['AccountDetailsScreen', AccountDetailsScreen],
    ['MyCertificatesScreen', MyCertificatesScreen],
    ['ProfileChangePasswordScreen', ProfileChangePasswordScreen],
    ['PaymentStatusScreen', PaymentStatusScreen],
    ['GatewayWebview', GatewayWebview],
    ['TransactionHistoryScreen', TransactionHistoryScreen],
    ['WalletTransactionsScreen', WalletTransactionsScreen],
    ['HistoryDetailsScreen', HistoryDetailsScreen],
    ['RaiseComplaintScreen', RaiseComplaintScreen],
    ['TopupListScreen', TopupListScreen],
    ['NinepayPaymentServiceScreen', NinepayPaymentServiceScreen],
    ['AllSubServicesScreen', AllSubServicesScreen],
    ['RechargeFinalFormScreen', RechargeFinalFormScreen],
    ['BbpsBillerScreen', BbpsBillerScreen],
    ['BbpsFinalFormScreen', BbpsFinalFormScreen],
    ['BbpsBillDetailsScreen', BbpsBillDetailsScreen],
] as const;

/**
 * Main stack Screens
 */
export const MainScreens: MainScreenConfig[] = MainStackScreens.map(
    ([name, component]) => ({
        name,
        component,
        options: defaultScreenOptions,
    }),
);

/**
 * Bottom navigation
 */
export const getTabs = (isDistributor: boolean): BottomScreenType[] => [
    {
        name: 'HomeScreen',
        component: isDistributor ? DistributorHomeScreen : HomeScreen,
        label: 'Home',
        Icon: HomeIcon,
        ActiveIcon: HomeActiveIcon,
        size: ms(17),
    },
    {
        name: 'ServicesScreen',
        component: ServicesScreen,
        label: 'Services',
        Icon: ServiceIcon,
        ActiveIcon: ServiceActiveIcon,
        size: ms(17),
    },
    {
        name: 'WalletScreen',
        component: WalletScreen,
        label: 'Wallet',
        Icon: WalletIcon,
        size: ms(17),
    },
    {
        name: 'HistoryScreen',
        component: HistoryScreen,
        label: 'History',
        Icon: HistoryIcon,
        ActiveIcon: HistoryActiveIcon,
        size: ms(19),
    },
    {
        name: 'TrackRequestScreen',
        component: TrackRequestScreen,
        label: 'Requests',
        Icon: RequestIcon,
        size: ms(17),
    },
    {
        name: 'ProfileScreen',
        component: isDistributor ? DistributorProfileScreen : ProfileScreen,
        label: 'Profile',
        Icon: ProfileIcon,
        ActiveIcon: ProfileActiveIcon,
        size: ms(17),
    },
];

export const getBottomTabScreens = (isDistributor: boolean) =>
    getTabs(isDistributor).filter((tab) =>
        isDistributor
            ? ['HomeScreen', 'ProfileScreen'].includes(tab.name)
            : true,
    );
