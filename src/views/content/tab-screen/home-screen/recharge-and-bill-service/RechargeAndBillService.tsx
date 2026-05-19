import { View, Text } from 'react-native';
import React from 'react';
import { RechargeAndBillServiceStyles as styles } from './RechargeAndBillServiceStyles';
import ServiceCardButton from '../../../../../components/service-card-button/ServiceCardButton';
import LoanIcon from '@svgs/loan.svg';
import PhoneIcon from '@svgs/phone.svg';
import ElectricityBillIcon from '@svgs/lightbulb-on.svg';
import MoreIcon from '@svgs/more.svg';

interface ServiceCardProps {
    showShadow?: boolean;
}

const RechargeAndBillService: React.FC<ServiceCardProps> = ({ showShadow }) => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Recharge &amp; Bill Services
            </Text>

            <View
                style={[
                    styles.np_service_card_container,
                    showShadow && styles.np_wallet_card_shadow,
                ]}
            >
                <ServiceCardButton
                    {...{
                        data: servicesRowOne,
                    }}
                />
            </View>
        </View>
    );
};

export default RechargeAndBillService;

const servicesRowOne = [
    {
        id: 1,
        title: 'Recharge',
        icon: PhoneIcon,
        size: 20,
    },
    {
        id: 2,
        title: 'Loan EMI',
        icon: LoanIcon,
        size: 20,
    },
    {
        id: 3,
        title: 'Electricity Bill',
        icon: ElectricityBillIcon,
        size: 20,
    },
    {
        id: 4,
        title: 'More',
        icon: MoreIcon,
        size: 20,
    },
];
