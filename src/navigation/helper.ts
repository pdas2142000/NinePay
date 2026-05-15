/**Screens*/
import ChangePasswordScreen from '../views/auth/change-password-screen';
import ForgotScreen from '../views/auth/forgot-screen';
import LoginScreen from '../views/auth/login-screen';
import RegisterScreen from '../views/auth/register-sccreen';
import ThankYouScreen from '../views/auth/thank-you-screen';
import HomeScreen from '../views/content/tab-screen/home-screen';
import WelcomeScreen from '../views/onboarding/welcome-screen';
import SetNewPasswordScreen from '../views/auth/set-new-password-screen';

/**Types*/
import {
    AuthScreenConfig,
    BottomScreenType,
    MainScreenConfig,
} from './stack-navigation/type';

/**Local Imports */
import { ms } from '../theme';

/**Icons */
import HomeIcon from '@svgs/home.svg';
import ServiceIcon from '@svgs/service.svg';
import ServicesScreen from '../views/content/tab-screen/services-screen';
import BottomNavigation from './tab-navigation';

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
        size: ms(20),
    },
    {
        name: 'ServicesScreen',
        component: ServicesScreen,
        label: 'Services',
        Icon: ServiceIcon,
        size: ms(20),
    },
];
