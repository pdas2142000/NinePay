/**React Imports */
import { View } from 'react-native';
import React from 'react';

/**Local Import */
import { HomeScreenStyles as styles } from './styles';
import WorkInProgress from '../../../../components/work_in-progress/WorkInProgress';

/**Main export */
const HomeScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default HomeScreen;
