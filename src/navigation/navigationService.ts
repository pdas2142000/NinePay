import {
    createNavigationContainerRef,
    StackActions,
} from '@react-navigation/native';

import {
    AuthStackParamList,
    ContentStackParamList,
    BottomTabParamList,
} from './navigationTypes';

/**
 * Merge All Types
 */
export type RootStackParamList = AuthStackParamList &
    ContentStackParamList &
    BottomTabParamList;

/**
 * Navigation Ref
 */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * Simple Navigate Function
 */
export const navigate = (screen: keyof RootStackParamList, params?: any) => {
    if (navigationRef.isReady()) {
        navigationRef.navigate(screen as any, params as never);
    }
};

/**
 * Nested Navigation
 */
export const navigateNested = (
    parent: keyof RootStackParamList,
    screen: string,
    params?: any,
) => {
    if (navigationRef.isReady()) {
        navigationRef.navigate(
            parent as any,
            {
                screen,
                params,
            } as never,
        );
    }
};

/**
 * Go Back
 */
export const goBack = () => {
    if (navigationRef.canGoBack()) {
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
