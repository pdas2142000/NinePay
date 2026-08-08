import { View } from 'react-native';
import React from 'react';
import WorkInProgress from '@comp/work_in-progress/WorkInProgress';
import { ProfileScreenStyles as styles } from './styles';
import Button from '@comp/button/Button';
import { useAuth } from '@store/auth-session/authSession.selector';

const DistributorProfileScreen: React.FC = () => {
    const { logout } = useAuth();
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
            <View style={styles.np_button_container}>

            <Button
                {...{
                    onPress: logout,
                    title: 'Logout',
                }}
            />
            </View>
        </View>
    );
};

export default DistributorProfileScreen;
