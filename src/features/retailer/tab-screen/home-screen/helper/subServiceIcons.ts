/**Icons */
import EnquiryIcon from '@svgs/sub-services/enquiry.svg';
import GasIcon from '@svgs/sub-services/gas.svg';
import PhoneIcon from '@svgs/sub-services/phone.svg';
import WaterIcon from '@svgs/sub-services/water.svg';
import ElectricityIcon from '@svgs/sub-services/electricity.svg';
import FastagIcon from '@svgs/sub-services/fastag.svg';
import BroadbandIcon from '@svgs/sub-services/broadband.svg';
import InsuranceIcon from '@svgs/sub-services/insurance.svg';
import LoanIcon from '@svgs/sub-services/loan.svg';
import CardIcon from '@svgs/sub-services/card.svg';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';
import type { SubServiceResponse } from '@features/retailer/shared/model/retailerShared.model';

/**Styles */
import { colors } from '@theme';

type SubServiceIcon = Pick<
    CategoryGridItem,
    'icon' | 'iconText' | 'iconSize' | 'iconColor'
>;

const iconRegistry: Record<string, SubServiceIcon> = {
    BALANCE_ENQUIRE: {
        icon: EnquiryIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    LPG: {
        icon: GasIcon,
        iconSize: 22,
        iconColor: colors.np_primary,
    },
    MOBILE: {
        icon: PhoneIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    WATER: {
        icon: WaterIcon,
        iconSize: 27,
        iconColor: colors.np_primary,
    },
    ELECTRICITY: {
        icon: ElectricityIcon,
        iconSize: 30,
        iconColor: colors.np_primary,
    },
    FASTAG: {
        icon: FastagIcon,
        iconSize: 40,
    },
    BROADBAND_POSTPAID: {
        icon: BroadbandIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    INSURANCE: {
        icon: InsuranceIcon,
        iconSize: 17,
        iconColor: colors.np_primary,
    },
    LOAN_REPAYMENT: {
        icon: LoanIcon,
        iconSize: 17,
        iconColor: colors.np_primary,
    },
    NCMC_RECHARGE: {
        icon: CardIcon,
        iconSize: 19,
        iconColor: colors.np_primary,
    },
};

export const getSubServiceIcon = (
    subService: SubServiceResponse,
): SubServiceIcon =>
    iconRegistry[subService.subServiceCode] ?? { iconText: 'I' };
