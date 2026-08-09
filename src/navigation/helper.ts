/**Screens*/
import ChangePasswordScreen from '@screens/auth/change-password-screen/view';
import ForgotScreen from '@screens/auth/forgot-screen/view';
import LoginScreen from '@screens/auth/login-screen/view';
import HomeScreen from '@screens/retailer/tab-screen/home-screen/view';
import SetNewPasswordScreen from '@screens/auth/set-new-password-screen/view';
import ServicesScreen from '@screens/retailer/tab-screen/services-screen/view';
import ProfileScreen from '@screens/retailer/tab-screen/profile-screen/view';
import WalletScreen from '@screens/retailer/tab-screen/wallet-screen/view';
import SetupYourWalletScreen from '@screens/retailer/stack-screen/setup-your-wallet-screen/view';
import HistoryScreen from '@screens/retailer/tab-screen/history-screen/view';
import HelpCenterScreen from '@screens/retailer/stack-screen/help-center-screen/view';
import WalletFundsScreen from '@screens/retailer/stack-screen/wallet-stack/wallet-fund-screen/view';
import AddMoneyOptionsScreen from '@screens/retailer/stack-screen/wallet-stack/add-mony-options-screen/view';
import DepositCashAddToWalletScreen from '@screens/retailer/stack-screen/wallet-stack/deposit-cash-add-wallet-screen/view';
import ContactUsScreen from '@screens/retailer/stack-screen/contact-us-screen/view';
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import NotificationScreen from '@screens/retailer/stack-screen/notification-screen/view';
import DetailsScreen from '@screens/retailer/stack-screen/details-screen/view';

//Distributor
import DistributorHomeScreen from '@screens/distributor/tab-screen/home-screen';
import DistributorProfileScreen from '@screens/distributor/tab-screen/profile-screen';

/**
 * Components
 */
import ThankYouScreen from '@comp/thank-you-screen';
import WorkInProgress from '@comp/work_in-progress/WorkInProgress';

/**Types*/
import {
    AuthScreenConfig,
    BottomScreenType,
    MainScreenConfig,
} from './stack-navigation/type';

/**Local Imports */
import { ms } from '../theme';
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
import WelcomeScreen from '@screens/onboarding/welcome-screen/view';
import AddMoneyOnline from '@screens/retailer/stack-screen/wallet-stack/AddMoneyOnline/view';
import VerifyScreen from '@screens/auth/register-screen/view/verify-screen';
import SetRolesScreen from '@screens/auth/register-screen/view/set-roles-screen';
import VerifyOtpScreen from '@screens/auth/register-screen/view/verify-otp-screen';
import DocumentScreen from '@screens/retailer/stack-screen/document-screen/view';
import PaymentStatusScreen from '@screens/retailer/stack-screen/payment-status-screen/view';
import AirpayWebview from '@screens/retailer/stack-screen/wallet-stack/AddMoneyOnline/view/airpay-webview';
import TransactionHistoryScreen from '@screens/retailer/stack-screen/transaction-histroy-screen/view';
import TrackRequestScreen from '@screens/retailer/stack-screen/track-request-screen/view';
import TrackRequestSingleScreen from '@screens/retailer/stack-screen/track-request-signle-screen/view';
import TrackDetailsScreen from '@screens/retailer/stack-screen/track-details-screen/view';
import WalletHistoryScreen from '@screens/retailer/stack-screen/wallet-history-screen/view';
import TopupListScreen from '@screens/retailer/stack-screen/topup-list-screen/view';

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
    ['ThankYouScreen', ThankYouScreen],
    ['HelpCenterScreen', HelpCenterScreen],
    ['WalletFundsScreen', WalletFundsScreen],
    ['AddMoneyOptionsScreen', AddMoneyOptionsScreen],
    ['DepositCashAddToWalletScreen', DepositCashAddToWalletScreen],
    ['AddMoneyOnline', AddMoneyOnline],
    ['TrackRequestScreen', TrackRequestScreen],
    ['TrackRequestSingleScreen', TrackRequestSingleScreen],
    ['TrackDetailsScreen', TrackDetailsScreen],
    ['ContactUsScreen', ContactUsScreen],
    ['NotificationScreen', NotificationScreen],
    ['DetailsScreen', DetailsScreen],
    ['DocumentScreen', DocumentScreen],
    ['PaymentStatusScreen', PaymentStatusScreen],
    ['AirpayWebview', AirpayWebview],
    ['TransactionHistoryScreen', TransactionHistoryScreen],
    ['WalletHistoryScreen', WalletHistoryScreen],
    ['TopupListScreen', TopupListScreen],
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
