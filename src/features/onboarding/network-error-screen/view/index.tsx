/** React Imports */
import React, { useState } from 'react';
import { View, Text, StatusBar, DevSettings } from 'react-native';

/** Libraries */
import LottieView from 'lottie-react-native';

/** Components */
import Button from '@comp/button';

/** Theme */
import { colors } from '@theme';

/** Local Imports */
import { NetworkErrorScreenStyles as styles } from './styles';

/** Main Export */
const NetworkErrorScreen: React.FC = () => {
    const [loading, setLoading] = useState(false);

    const handleReload = () => {
        setLoading(true);
        setTimeout(() => {
            DevSettings.reload();
        }, 1000);
    };
    return (
        <View style={styles.np_ofline_container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={colors.np_error}
            />
            <View
                style={{
                    flexGrow: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <View style={styles.np_net_box}>
                    <LottieView
                        source={require('../../../../assets/animations/connection.json')}
                        autoPlay
                        loop
                        style={{ width: '100%', height: '100%' }}
                    />
                </View>
                <View style={styles.np_header_container}>
                    <Text style={styles.np_header}>
                        Wifi and Mobile data disabled!
                    </Text>
                    <Text style={styles.np_sub_header}>
                        Seems like your Wifi and Mobile data are turned off.
                        Please enable internet and try again
                    </Text>
                </View>
            </View>
            <Button
                {...{
                    title: 'Reload',
                    onPress: handleReload,
                    loading: loading,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default NetworkErrorScreen;
