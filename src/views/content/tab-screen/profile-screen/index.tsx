import { View } from 'react-native';
import React from 'react';
import { ProfileScreenStyles as styles } from './styles';
import WorkInProgress from '../../../../components/work_in-progress/WorkInProgress';

const ProfileScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default ProfileScreen;
