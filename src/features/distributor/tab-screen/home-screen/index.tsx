import { View } from 'react-native';
import React from 'react';
import { HomeScreenStyles as styles } from './styles';
import WorkInProgress from '@comp/work-in-progress';

const DistributorHomeScreen: React.FC = () => {
    
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default DistributorHomeScreen;
