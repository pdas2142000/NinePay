import CmsIcon from '@svgs/cms.svg';
import DepositIcon from '@svgs/deposit.svg';
import AtmIcon from '@svgs/atm.svg';
import EnquiryIcon from '@svgs/enquiry.svg';
import DmtIcon from '@svgs/dmt.svg';
import UpiIcon from '@svgs/upi.svg';
import CashIcon from '@svgs/cash.svg';
import LoanIcon from '@svgs/loan.svg';
import PhoneIcon from '@svgs/phone.svg';
import ElectricityBillIcon from '@svgs/lightbulb-on.svg';
import MoreIcon from '@svgs/more.svg';
import TrainIcon from '@svgs/train.svg';
import FlightIcon from '@svgs/flight.svg';
import MetroIcon from '@svgs/metro.svg';

interface ListType {
    id: number;
    title: string;
    icon: React.ComponentType;
    size: number;
}

export const servicesRowOne: ListType[] = [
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

export const servicesRowTwo: ListType[] = [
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

export const RechargeAndBillServiceData: ListType[] = [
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

export const PopularServicesData: ListType[] = [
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
