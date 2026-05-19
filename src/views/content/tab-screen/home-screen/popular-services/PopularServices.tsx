import { View, Text } from 'react-native';
import React from 'react';
import { PopularServicesStyles as styles } from './PopularServicesStyles';
import CmsIcon from '@svgs/cms.svg';
import DepositIcon from '@svgs/deposit.svg';
import EnquiryIcon from '@svgs/enquiry.svg';
import DmtIcon from '@svgs/dmt.svg';
import ServiceCardButton from '../../../../../components/service-card-button/ServiceCardButton';

interface PopularServicesProps {
    showShadow?: boolean;
}

const PopularServices: React.FC<PopularServicesProps> = ({showShadow}) => {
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

export default PopularServices;

const servicesRowOne = [
    {
        id: 3,
        title: 'CMS',
        icon: CmsIcon,
        size: 21,
    },
    {
        id: 4,
        title: 'Cash Deposit',
        icon: DepositIcon,
        size: 22,
    },
    {
        id: 2,
        title: 'DMT',
        icon: DmtIcon,
        size: 19,
    },
    {
        id: 1,
        title: 'Balance Enquiry',
        icon: EnquiryIcon,
        size: 20,
    },
];