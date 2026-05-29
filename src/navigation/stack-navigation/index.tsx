/** React */
import React from 'react';

/** Screens */
import SplashScreen from '../../views/onboarding/splash-screen';

/** Liabary*/
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthStack, MainStack } from './StackNavigation';
import { useAuth } from '../../context/auth-context/AuthContext';

const AppNavigation: React.FC = () => {
    const { token, isLoading } = useAuth();

    // const [Loading, SetLoading] = useState<boolean>(true);
    // useEffect(() => {
    //     setTimeout(() => {
    //         SetLoading(false);
    //     }, 1500);
    // }, []);

    if (isLoading) {
        return <SplashScreen />;
    } else {
        return (
            <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
                {token ? (
                    <>
                        <MainStack />
                    </>
                ) : (
                    <>
                        <AuthStack />
                    </>
                )}
            </SafeAreaView>
        );
    }
};

export default AppNavigation;
