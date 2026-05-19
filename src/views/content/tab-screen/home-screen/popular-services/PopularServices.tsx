import { View, Text } from 'react-native';
import React from 'react';
import { PopularServicesStyles as styles } from './PopularServicesStyles';
import TrainIcon from '@svgs/train.svg';
import FlightIcon from '@svgs/flight.svg';
import MetroIcon from '@svgs/metro.svg';
import MoreIcon from '@svgs/more.svg';
import ServiceCardButton from '../../../../../components/service-card-button/ServiceCardButton';

interface PopularServicesProps {
    showShadow?: boolean;
}

const PopularServices: React.FC<PopularServicesProps> = ({ showShadow }) => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Popular Services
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

export default PopularServices;

const servicesRowOne = [
    {
        id: 1,
        title: 'Train Tickets',
        icon: TrainIcon,
        size: 22,
    },
    {
        id: 2,
        title: 'Flight Tickets',
        icon: FlightIcon,
        size: 25,
    },
    {
        id: 3,
        title: 'Metro Tickets',
        icon: MetroIcon,
        size: 20,
    },
    {
        id: 4,
        title: 'More',
        icon: MoreIcon,
        size: 20,
    },
];
