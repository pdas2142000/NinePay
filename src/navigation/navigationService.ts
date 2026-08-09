import {
    createNavigationContainerRef,
    StackActions,
} from '@react-navigation/native';

import {
    AuthStackParamList,
    ContentStackParamList,
} from './navigationTypes';
import { BottomTabParamList } from './navigationTypes';

/**
 * Merge All Types
 */
export type RootStackParamList = AuthStackParamList &
    ContentStackParamList;

type RootScreen = keyof RootStackParamList;
type TabScreen = keyof BottomTabParamList;
type NavigationScreen = RootScreen | TabScreen;

const bottomTabScreens = new Set<TabScreen>([
    'HomeScreen',
    'ServicesScreen',
    'WalletScreen',
    'HistoryScreen',
    'ProfileScreen',
]);

/**
 * Navigation Ref
 */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * Simple Navigate Function
 */
export const navigate = (screen: NavigationScreen, params?: unknown) => {
    if (!navigationRef.isReady()) {
        return;
    }

    if (bottomTabScreens.has(screen as TabScreen)) {
        navigationRef.navigate('BottomNavigation', {
            screen: screen as TabScreen,
            params,
        } as never);
        return;
    }

    navigationRef.navigate(...([screen, params] as never));
};

/**
 * Go Back
 */
export const goBack = () => {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
        navigationRef.goBack();
    }
};

export const replace = <T extends keyof RootStackParamList>(
    screen: T,
    params?: RootStackParamList[T],
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.replace(screen, params));
    }
};
