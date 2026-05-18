/**React Imports */
import { View } from 'react-native';

/**Liabary */
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

/**Local Import */
import { CustomTabstyles as styles } from './styles';

/**Component */
import AnimateView from '../../../components/animate-view/AnimateView';
import TabItem from './TabItem';

/**Main export */
export function MyTabBar({
    state,
    descriptors,
    navigation,
}: BottomTabBarProps) {
    return (
        <SafeAreaView>
            <AnimateView
                translateY={80}
                initialScale={0.95}
                scale={1}
                duration={700}
            >
                <View style={styles.as_main_wrapper}>
                    {state.routes.map((route, index) => (
                        <TabItem
                            key={route.key}
                            route={route}
                            index={index}
                            state={state}
                            descriptors={descriptors}
                            navigation={navigation}
                            styles={styles}
                        />
                    ))}
                </View>
            </AnimateView>
        </SafeAreaView>
    );
}
