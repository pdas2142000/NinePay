import { KeyboardAvoidingView, Platform } from 'react-native';
import { Tab } from '../navigationTypes';
import { getBottomTabScreens } from '../helper';
import { MyTabBar } from './customeTab/CustomeTab';
import { useAuth } from '@context/auth-context/AuthContext';

export const BottomNavigation: React.FC = () => {
    const { Role } = useAuth();

    const isDistributor = Role?.includes('DISTRIBUTOR') ?? false;

    const bottomTabScreens = getBottomTabScreens(isDistributor);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'android' ? 'height' : undefined}
            keyboardVerticalOffset={Platform.OS === 'android' ? -50 : 0}
        >
            <Tab.Navigator
                id={undefined}
                // eslint-disable-next-line react/no-unstable-nested-components
                tabBar={(props) => (
                    <MyTabBar {...props} tabs={bottomTabScreens} />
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
