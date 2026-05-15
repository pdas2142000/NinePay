import { View, Text } from 'react-native';
import React from 'react';
import { HomeScreenStyles as styles } from './styles';
import { useAuth } from '../../../../context/auth-context/AuthContext';
import Button from '../../../../components/button/Button';

const HomeScreen: React.FC = () => {
    const { logout } = useAuth();
    return (
        <View style={styles.np_container}>
            <Text>HomeScreen</Text>
            <Button
                {...{
                    title: 'Logout',
                    onPress: logout,
                    loading: false,
                    disabled: false,
                }}
            />
        </View>
    );
};

export default HomeScreen;
