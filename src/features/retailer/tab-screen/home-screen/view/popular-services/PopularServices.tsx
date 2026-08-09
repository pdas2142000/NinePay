/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { PopularServicesStyles as styles } from './styles';
import ServiceCardButton from '@comp/service-card-button';
import { PopularServicesData } from '../../helper/home.helper';

/**Main Export */
const PopularServices: React.FC = () => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Popular Services
            </Text>
            <View style={[styles.np_service_card_container]}>
                <ServiceCardButton
                    {...{
                        data: PopularServicesData,
                    }}
                />
            </View>
        </View>
    );
};

export default PopularServices;
