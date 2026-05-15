import { KeyboardAvoidingView, Platform } from 'react-native';
import { Tab } from '../navigationTypes';
import { BottomTabScreens } from '../helper';
import { MyTabBar } from './customeTab/CustomeTab';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const RenderTabBar = (props: BottomTabBarProps) => <MyTabBar {...props} />;

const BottomNavigation: React.FC = () => {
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
                {BottomTabScreens.map(({ name, component }) => (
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
