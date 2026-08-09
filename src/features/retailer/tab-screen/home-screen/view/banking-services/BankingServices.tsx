/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { BankingServicesStyles as styles } from './BankingServicesStyles';
import ServiceCardButton from '../../../../../../components/common/service-card-button/ServiceCardButton';
import { ms } from '../../../../../../theme';
import { servicesRowOne, servicesRowTwo } from '../../helper/home.helper';

/**Main Export */
const BankingServices: React.FC = () => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Banking Services
            </Text>
            <View style={[styles.np_service_card_container]}>
                <ServiceCardButton
                    {...{
                        data: servicesRowOne,
                    }}
                />
                <View style={{ marginTop: ms(15) }}>
                    <ServiceCardButton
                        {...{
                            data: servicesRowTwo,
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default BankingServices;
