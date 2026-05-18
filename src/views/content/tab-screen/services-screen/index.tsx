import { View } from 'react-native';
import React from 'react';
import { ServicesScreenStyles as styles } from './styles';
import WorkInProgress from '../../../../components/work_in-progress/WorkInProgress';

const ServicesScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default ServicesScreen;
