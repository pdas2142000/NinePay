import { View } from 'react-native';
import React from 'react';
import { HomeScreenStyles as styles } from './styles';
import WorkInProgress from '@comp/work_in-progress/WorkInProgress';

const DistributorHomeScreen: React.FC = () => {
    
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default DistributorHomeScreen;
