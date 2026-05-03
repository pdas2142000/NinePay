import { View } from 'react-native';
import React from 'react';
import SplashScreen from './src/views/onboarding/splash-screen';

const App = () => {
    return (
        <View style={{ flex: 1 }}>
            <SplashScreen />
        </View>
    );
};

export default App;
