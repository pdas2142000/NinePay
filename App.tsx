/**React Imports */
import { View } from 'react-native';
import React from 'react';
import WelcomeScreen from './src/views/onboarding/welcome-screen';

const App = () => {
    return (
        <View style={{ flex: 1 }}>
            <WelcomeScreen />
        </View>
    );
};

export default App;
