/**Screens*/
import ChangePasswordScreen from '../views/auth/change-password-screen';
import ForgotScreen from '../views/auth/forgot-screen';
import LoginScreen from '../views/auth/login-screen';
import RegisterScreen from '../views/auth/register-sccreen';
import HomeScreen from '../views/content/tab-screen/home-screen';
import WelcomeScreen from '../views/onboarding/welcome-screen';
import SetNewPasswordScreen from '../views/auth/set-new-password-screen';
import ThankYouScreen from '../components/thank-you-screen';
import ServicesScreen from '../views/content/tab-screen/services-screen';
import SearchScreen from '../views/content/tab-screen/search-screen';
import ProfileScreen from '../views/content/tab-screen/profile-screen';

/**Types*/
import {
    AuthScreenConfig,
    BottomScreenType,
    MainScreenConfig,
} from './stack-navigation/type';

/**Local Imports */
import { ms } from '../theme';
import BottomNavigation from './tab-navigation';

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
import WorkInProgress from '../components/work_in-progress/WorkInProgress';
import WalletScreen from '../views/content/tab-screen/wallet-screen';

/**
 * Auth stack Screens
 */
export const AuthScreens: AuthScreenConfig[] = [
    {
        name: 'WelcomeScreen',
        component: WelcomeScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'LoginScreen',
        component: LoginScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'ForgotScreen',
        component: ForgotScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'RegisterScreen',
        component: RegisterScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'ThankYouScreen',
        component: ThankYouScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'ChangePasswordScreen',
        component: ChangePasswordScreen,
        options: { animation: 'simple_push' },
    },
    {
        name: 'SetNewPasswordScreen',
        component: SetNewPasswordScreen,
        options: { animation: 'simple_push' },
    },
];

/**
 * Main stack Screens
 */
export const MainScreens: MainScreenConfig[] = [
    {
        name: 'BottomNavigation',
        component: BottomNavigation,
        options: { animation: 'simple_push' },
    },
    {
        name: 'WorkInProgress',
        component: WorkInProgress,
        options: { animation: 'simple_push' },
    },
];

/**
 * Bottom navigation
 */

export const BottomTabScreens: BottomScreenType[] = [
    {
        name: 'HomeScreen',
        component: HomeScreen,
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
        component: SearchScreen,
        label: 'History',
        Icon: HistoryIcon,
        ActiveIcon: HistoryActiveIcon,
        size: ms(19),
    },
    {
        name: 'ProfileScreen',
        component: ProfileScreen,
        label: 'Profile',
        Icon: ProfileIcon,
        ActiveIcon: ProfileActiveIcon,
        size: ms(17),
    },
];
