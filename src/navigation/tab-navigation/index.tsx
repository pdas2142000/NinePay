import {
    BackHandler,
    KeyboardAvoidingView,
    Platform,
    ToastAndroid,
} from 'react-native';
import React, { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Tab } from '../navigationTypes';
import { getBottomTabScreens } from '../navigationConfig';
import { CustomTabBar } from './custom-tab';
import { useAuth } from '@store/auth-session/authSession.selector';
import { navigate, navigationRef } from '../navigationService';

export const BottomNavigation: React.FC = () => {
    const { Role } = useAuth();
    const lastBackPressAt = useRef(0);

    const isDistributor = Role?.includes('DISTRIBUTOR') ?? false;
    const bottomTabScreens = getBottomTabScreens(isDistributor);

    useFocusEffect(
        useCallback(() => {
            const backHandler = BackHandler.addEventListener(
                'hardwareBackPress',
                () => {
                    const currentRouteName =
                        navigationRef.getCurrentRoute()?.name;

                    if (currentRouteName !== 'HomeScreen') {
                        lastBackPressAt.current = 0;
                        navigate('HomeScreen');
                        return true;
                    }

                    const now = Date.now();

                    if (now - lastBackPressAt.current < 2000) {
                        BackHandler.exitApp();
                        return true;
                    }

                    lastBackPressAt.current = now;
                    ToastAndroid.show(
                        'Press back again to exit',
                        ToastAndroid.SHORT,
                    );
                    return true;
                },
            );

            return () => backHandler.remove();
        }, []),
    );

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'android' ? 'height' : undefined}
            keyboardVerticalOffset={Platform.OS === 'android' ? -50 : 0}
        >
            <Tab.Navigator
                id={undefined}
                backBehavior="initialRoute"
                // eslint-disable-next-line react/no-unstable-nested-components
                tabBar={(props) => (
                    <CustomTabBar {...props} tabs={bottomTabScreens} />
                )}
                initialRouteName="HomeScreen"
                screenOptions={{
                    headerShown: false,
                }}
            >
                {bottomTabScreens.map(({ name, component }) => (
                    <Tab.Screen key={name} name={name} component={component} />
                ))}
            </Tab.Navigator>
        </KeyboardAvoidingView>
    );
};
