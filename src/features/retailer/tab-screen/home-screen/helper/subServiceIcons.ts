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
import CableIcon from '@svgs/sub-services/cable-tv.svg';
import ClubsAndAssociationsIcon from '@svgs/sub-services/clubs-and-associations.svg';
import CreditCardIcon from '@svgs/sub-services/credit-card.svg';
import EChallanIcon from '@svgs/sub-services/e-challan.svg';
import DonationIcon from '@svgs/sub-services/donation.svg';
import EducationIcon from '@svgs/sub-services/education.svg';
import HospitalIcon from '@svgs/sub-services/hospital.svg';
import HospitalPathIcon from '@svgs/sub-services/hospital-path.svg';
import HousingSocietyIcon from '@svgs/sub-services/housing-society.svg';
import LandlineIcon from '@svgs/sub-services/landline.svg';
import MunicipalityIcon from '@svgs/sub-services/municipality.svg';
import TaxesIcon from '@svgs/sub-services/taxes.svg';
import NPSIcon from '@svgs/sub-services/nps.svg';
import RDIcon from '@svgs/sub-services/rd.svg';
import RentIcon from '@svgs/sub-services/rent.svg';
import SubscriptionIcon from '@svgs/sub-services/subscription.svg';
import DishTVIcon from '@svgs/sub-services/dish-tv.svg';
import AirtelIcon from '@svgs/sub-services/airtel.svg';
import VideoconIcon from '@svgs/sub-services/videocon.svg';
import SunDirectIcon from '@svgs/sub-services/sun-direct.svg';
import TataSkyIcon from '@svgs/sub-services/tata-sky.svg';
import BsnlIcon from '@svgs/sub-services/bsnl.svg';
import ViIcon from '@svgs/sub-services/vi.svg';
import JioIcon from '@svgs/sub-services/jio.svg';
import CocacolaIcon from '@svgs/sub-services/coca-cola.svg';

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
    MOBILE_POSTPAID: {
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
        iconSize: 28,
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
    CABLE_TV: {
        icon: CableIcon,
        iconSize: 23,
        iconColor: colors.np_primary,
    },
    CLUBS_AND_ASSOCIATIONS: {
        icon: ClubsAndAssociationsIcon,
        iconSize: 25,
        iconColor: colors.np_primary,
    },
    CREDIT_CARD: {
        icon: CreditCardIcon,
        iconSize: 22,
        iconColor: colors.np_primary,
    },
    E_CHALLAN: {
        icon: EChallanIcon,
        iconSize: 22,
        iconColor: colors.np_primary,
    },
    DONATION: {
        icon: DonationIcon,
        iconSize: 17,
        iconColor: colors.np_primary,
    },
    EDUCATION_FEES: {
        icon: EducationIcon,
        iconSize: 18,
        iconColor: colors.np_primary,
    },
    HOSPITAL: {
        icon: HospitalIcon,
        iconSize: 18,
        iconColor: colors.np_primary,
    },
    HOSPITAL_AND_PATHOLOGY: {
        icon: HospitalPathIcon,
        iconSize: 18,
        iconColor: colors.np_primary,
    },
    HOUSING_SOCIETY: {
        icon: HousingSocietyIcon,
        iconSize: 18,
        iconColor: colors.np_primary,
    },
    LANDLINE_POSTPAID: {
        icon: LandlineIcon,
        iconSize: 23,
        iconColor: colors.np_primary,
    },
    MUNICIPAL_SERVICES: {
        icon: MunicipalityIcon,
        iconSize: 24,
        iconColor: colors.np_primary,
    },
    MUNICIPAL_TAXES: {
        icon: TaxesIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    NPS: {
        icon: NPSIcon,
        iconSize: 20,
        iconColor: colors.np_primary,
    },
    RECURRING_DEPOSIT: {
        icon: RDIcon,
        iconSize: 23,
        iconColor: colors.np_primary,
    },
    RENTAL: {
        icon: RentIcon,
        iconSize: 23,
        iconColor: colors.np_primary,
    },
    SUBSCRIPTION: {
        icon: SubscriptionIcon,
        iconSize: 21,
        iconColor: colors.np_primary,
    },
    DTV: {
        icon: DishTVIcon,
        iconSize: 35,
        iconColor: colors.np_primary,
    },
    A: {
        icon: AirtelIcon,
        iconSize: 19,
    },
    ADT: {
        icon: AirtelIcon,
        iconSize: 19,
    },
    VDTV: {
        icon: VideoconIcon,
        iconSize: 25,
        iconColor: colors.np_primary,
    },
    SUND: {
        icon: SunDirectIcon,
        iconSize: 35,
    },
    TSKY: {
        icon: TataSkyIcon,
        iconSize: 35,
    },
    BSNL: {
        icon: BsnlIcon,
        iconSize: 35,
    },
    BSNLT: {
        icon: BsnlIcon,
        iconSize: 35,
    },
    VI: {
        icon: ViIcon,
        iconSize: 20,
    },
    JIO: {
        icon: JioIcon,
        iconSize: 25,
    },
    COCA_COLA: {
        icon: CocacolaIcon,
        iconSize: 35,
    },
};

export const getSubServiceIcon = (
    subService: Pick<SubServiceResponse, 'subServiceCode'>,
): SubServiceIcon =>
    iconRegistry[subService.subServiceCode] ?? { iconText: 'I' };
