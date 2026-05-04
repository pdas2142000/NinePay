/**React Imports */
import {
    View,
    Text,
    StatusBar,
    Pressable,
    ActivityIndicator,
    DevSettings,
} from 'react-native';
import React, { useState } from 'react';

/*Local Import*/
import { NetworkErrorScreenStyles as styles } from './styles';
import { colors } from '../../../theme';

/** Liabary*/
import LottieView from 'lottie-react-native';

/*Main export*/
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
                        source={require('../../../assets/animation/connection.json')}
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
            <Pressable
                style={styles.np_reload}
                onPress={handleReload}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator size="small" color={colors.np_white} />
                ) : (
                    <Text style={styles.np_retry}>Reload</Text>
                )}
            </Pressable>
        </View>
    );
};

export default NetworkErrorScreen;
