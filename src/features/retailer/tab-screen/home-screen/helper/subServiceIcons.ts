/**Icons */
import EnquiryIcon from '@svgs/enquiry.svg';
import GasIcon from '@svgs/gas.svg';
import PhoneIcon from '@svgs/phone.svg';
import WaterIcon from '@svgs/water.svg';
import ElectricityIcon from '@svgs/electricity.svg';
import FastagIcon from '@svgs/fastag.svg';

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
};

export const getSubServiceIcon = (
    subService: SubServiceResponse,
): SubServiceIcon =>
    iconRegistry[subService.subServiceCode] ?? { iconText: 'I' };
