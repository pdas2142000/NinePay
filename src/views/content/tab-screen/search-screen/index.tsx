import { View } from 'react-native';
import React from 'react';
import { SearchScreenStyles as styles } from './styles';
import WorkInProgress from '../../../../components/work_in-progress/WorkInProgress';

const SearchScreen: React.FC = () => {
    return (
        <View style={styles.np_container}>
            <WorkInProgress />
        </View>
    );
};

export default SearchScreen;
