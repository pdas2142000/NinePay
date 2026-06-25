import { KeyboardAvoidingView, Platform } from 'react-native';
import { Tab } from '../navigationTypes';
import { getBottomTabScreens } from '../helper';
import { MyTabBar } from './customeTab/CustomeTab';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useAuth } from '@context/auth-context/AuthContext';

const RenderTabBar = (props: BottomTabBarProps) => <MyTabBar {...props} />;

const BottomNavigation: React.FC = () => {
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
                tabBar={RenderTabBar}
                initialRouteName="HomeScreen"
                screenOptions={{
                    headerShown: false,
                }}
            >
                {bottomTabScreens.map(({ name, component }) => (
                    <Tab.Screen
                        key={name}
                        {...{
                            name,
                            component,
                        }}
                    />
                ))}
            </Tab.Navigator>
        </KeyboardAvoidingView>
    );
};

export default BottomNavigation;
