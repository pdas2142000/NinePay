import { AuthScreens, MainScreens } from '../helper';
import { MainStackNav, Stack } from '../navigationTypes';

export const AuthStack = () => {
    return (
        <Stack.Navigator
            initialRouteName="WelcomeScreen"
            screenOptions={{ headerShown: false }}
        >
            {AuthScreens.map(({ name, component, options }) => (
                <Stack.Screen
                    key={name}
                    name={name}
                    component={component}
                    options={options}
                />
            ))}
        </Stack.Navigator>
    );
};

export const MainStack = () => {
    return (
        <MainStackNav.Navigator
            initialRouteName="BottomNavigation"
            screenOptions={{ headerShown: false }}
        >
            {MainScreens.map(({ name, component, options }) => (
                <MainStackNav.Screen
                    key={name}
                    name={name}
                    component={component}
                    options={options}
                />
            ))}
        </MainStackNav.Navigator>
    );
};

export const DistributorStack = () => {
    return (
        <MainStackNav.Navigator
            initialRouteName="BottomNavigation"
            screenOptions={{ headerShown: false }}
        >
            {MainScreens.map(({ name, component, options }) => (
                <MainStackNav.Screen
                    key={name}
                    name={name}
                    component={component}
                    options={options}
                />
            ))}
        </MainStackNav.Navigator>
    );
};
