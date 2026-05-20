/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { SetupYourWalletStyles as styles } from './styles';

/**Main Export */
const SetupYourWalletForm: React.FC = () => {
    return (
        <View style={styles.np_form_container}>
            <Text>SetupYourWalletForm</Text>
        </View>
    );
};

export default SetupYourWalletForm;
