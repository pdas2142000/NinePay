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
import MobilePostpaidIcon from '@svgs/categories/mobile-postpaid.svg';
import MobilePrepaidIcon from '@svgs/categories/mobile-prepaid.svg';
import DthIcon from '@svgs/categories/dth.svg';
import ElectricityIcon from '@svgs/categories/electricity.svg';
import FastagIcon from '@svgs/categories/fastag.svg';
import WaterIcon from '@svgs/categories/water.svg';
import GasIcon from '@svgs/categories/gas.svg';
import BroadbandIcon from '@svgs/categories/broadband.svg';
import type { CategoryGridItem } from '@comp/category-grid';
import { colors } from '@theme';

interface ListType {
    id: number;
    title: string;
    icon: React.ComponentType;
    size: number;
}

export const HomeCategories: CategoryGridItem[] = [
    {
        id: 'mobile-postpaid',
        title: 'Mobile\nPostpaid',
        icon: MobilePostpaidIcon,
    },
    {
        id: 'mobile-prepaid',
        title: 'Mobile\nPrepaid',
        icon: MobilePrepaidIcon,
    },
    {
        id: 'dth',
        title: 'DTH',
        icon: DthIcon,
        iconSize: 27,
    },
    {
        id: 'electricity',
        title: 'Electricity',
        icon: ElectricityIcon,
        iconSize: 27,
    },
    {
        id: 'fastag',
        title: 'FASTag',
        icon: FastagIcon,
        iconSize: 28,
    },
    {
        id: 'water',
        title: 'Water',
        icon: WaterIcon,
        iconSize: 27,
    },
    {
        id: 'gas',
        title: 'Gas',
        icon: GasIcon,
        iconSize: 27,
    },
    {
        id: 'broadband',
        title: 'Broadband',
        icon: BroadbandIcon,
        iconSize: 28,
    },
];

export const HomeBankingServices: CategoryGridItem[] = [
    {
        id: 'cms',
        title: 'CMS',
        icon: CmsIcon,
        iconSize: 21,
        iconColor: colors.np_primary,
    },
    {
        id: 'cash-deposit',
        title: 'Cash\nDeposit',
        icon: DepositIcon,
        iconSize: 22,
        iconColor: colors.np_primary,
    },
    {
        id: 'dmt',
        title: 'DMT',
        icon: DmtIcon,
        iconSize: 19,
        iconColor: colors.np_primary,
    },
    {
        id: 'balance-enquiry',
        title: 'Balance\nEnquiry',
        icon: EnquiryIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    {
        id: 'cash-upi',
        title: 'Cash UPI',
        icon: UpiIcon,
        iconSize: 23,
        iconColor: colors.np_primary,
    },
    {
        id: 'atm-balance',
        title: 'ATM\nBalance',
        icon: AtmIcon,
        iconSize: 18,
        iconColor: colors.np_primary,
    },
    {
        id: 'cash-collection',
        title: 'Cash\nCollection',
        icon: CashIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    {
        id: 'more-banking',
        title: 'More',
        icon: MoreIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
];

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
