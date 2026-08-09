/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { RechargeAndBillServiceStyles as styles } from './RechargeAndBillServiceStyles';
import ServiceCardButton from '../../../../../../components/common/service-card-button/ServiceCardButton';

/**Icons */
import { RechargeAndBillServiceData } from '../../helper/home.helper';

/**Main Export */
const RechargeAndBillService: React.FC = () => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Recharge & Bill Services
            </Text>
            <View style={[styles.np_service_card_container]}>
                <ServiceCardButton
                    {...{
                        data: RechargeAndBillServiceData,
                    }}
                />
            </View>
        </View>
    );
};

export default RechargeAndBillService;
