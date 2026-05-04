/**Screens*/
import HomeScreen from '../views/content/home-screen';
import WelcomeScreen from '../views/onboarding/welcome-screen';

/**Types*/
import { AuthScreenConfig, MainScreenConfig } from './stack-navigation/type';

/**
 * Auth stack Screens
 */
export const AuthScreens: AuthScreenConfig[] = [
    {
        name: 'WelcomeScreen',
        component: WelcomeScreen,
        options: { animation: 'simple_push' },
    },
];

/**
 * Main stack Screens
 */
export const MainScreens: MainScreenConfig[] = [
    {
        name: 'HomeScreen',
        component: HomeScreen,
        options: { animation: 'simple_push' },
    },
];
