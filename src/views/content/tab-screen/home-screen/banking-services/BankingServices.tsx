import { View, Text } from 'react-native';
import React from 'react';
import { BankingServicesStyles as styles } from './BankingServicesStyles';
import CmsIcon from '@svgs/cms.svg';
import DepositIcon from '@svgs/deposit.svg';
import AtmIcon from '@svgs/atm.svg';
import EnquiryIcon from '@svgs/enquiry.svg';
import DmtIcon from '@svgs/dmt.svg';
import UpiIcon from '@svgs/upi.svg';
import CashIcon from '@svgs/cash.svg';
import MoreIcon from '@svgs/more.svg';
import ServiceCardButton from '../../../../../components/service-card-button/ServiceCardButton';
import { ms } from '../../../../../theme';

interface ServiceCardProps {
    showShadow?: boolean;
}

const BankingServices: React.FC<ServiceCardProps> = ({ showShadow }) => {
    return (
        <View>
            <Text style={styles.np_service_header_card_text}>
                Banking Services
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

const servicesRowTwo = [
    {
        id: 3,
        title: 'Cash UPI',
        icon: UpiIcon,
        size: 23,
    },
    {
        id: 4,
        title: 'ATM Balance',
        icon: AtmIcon,
        size: 18,
    },
    {
        id: 1,
        title: 'Cash Collection',
        icon: CashIcon,
        size: 20,
    },
    {
        id: 2,
        title: 'More',
        icon: MoreIcon,
        size: 20,
    },
];
