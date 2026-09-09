import {
    createNativeStackNavigator,
    NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import {
    BottomTabNavigationProp,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import type { BbpsBillerResponse } from '@features/retailer/stack-screen/bbps-service-stack/bbps-biller-screen/model/bbpsBiller.model';
import type {
    BbpsFetchBillResponse,
    BbpsMetadataBiller,
} from '@features/retailer/stack-screen/bbps-service-stack/bbps-final-form-screen/model/bbpsFinalForm.model';
import type { PaymentStatusParams } from '@features/retailer/stack-screen/payment-status-screen/model/paymentStatus.model';
import type { HistoryDetailsScreenParams } from '@features/retailer/stack-screen/history-details-screen/model/historyDetails.model';
import type { BbpsServiceHistoryItem } from '@features/retailer/tab-screen/history-screen/helper';
import type { BbpsTransactionDetails } from '@features/retailer/stack-screen/history-details-screen/model/historyDetails.model';
import type { ComplaintDetailsData } from '@features/retailer/stack-screen/track-details-screen/model/trackDetails.model';
import type { ServiceDisplay } from '@features/retailer/shared/model/retailerShared.model';

// -----------------------------
// Stack Param List & Navigation
// -----------------------------

export type AuthStackParamList = {
    LoginScreen: undefined;
    WelcomeScreen: undefined;
    ForgotScreen: undefined;
    ThankYouScreen: {
        title?: string;
        subtext?: string;
        screenName?: string;
        buttonName?: string;
        onNavigate?: any;
        type?: string;
    };
    ChangePasswordScreen: undefined;
    SetNewPasswordScreen: undefined;
    ContactUsScreen: undefined;
    VerifyScreen: undefined;
    SetRolesScreen: undefined;
    VerifyOtpScreen: undefined;
};
export type ContentStackParamList = {
    BottomNavigation: NavigatorScreenParams<BottomTabParamList> | undefined;
    WorkInProgress: undefined;
    SetupYourWalletScreen: undefined;
    BankDetailsScreen: undefined;
    AddNewBankAccountScreen: undefined;
    TransactionHistoryScreen: undefined;
    ThankYouScreen: {
        title?: string;
        subtext?: string;
        screenName?: string;
        buttonName?: string;
        onNavigate?: any;
        type?: string;
    };
    HelpCenterScreen: undefined;
    WalletOptionsScreen: {
        type: 'ADD_MONEY' | 'WITHDRAW';
    };
    AddMoneyOfflineScreen: undefined;
    WithdrawMoneyOfflineScreen: undefined;
    AddMoneyOnline: undefined;
    TrackRequestScreen: undefined;
    TrackRequestSingleScreen: {
        header: string;
        type: 'SUPPORT' | 'RECHARGE' | 'WITHDRAWAL';
    };
    TrackDetailsScreen: {
        id: string | null;
        ref?: string | null;
        type: string;
        backToProfile?: boolean;
        headerType?: string;
        billPaymentData?: BbpsServiceHistoryItem | BbpsTransactionDetails;
        complaintData?: ComplaintDetailsData;
    };
    ContactUsScreen: undefined;
    NotificationScreen: undefined;
    SocialLinksScreen: undefined;
    AccountDetailsScreen: undefined;
    MyCertificatesScreen: undefined;
    PaymentStatusScreen: PaymentStatusParams;
    GatewayWebview: {
        paymentHtml?: string;
        checkoutUrl?: string;
        orderId?: string;
    };
    WalletHistoryScreen: undefined;
    HistoryDetailsScreen: HistoryDetailsScreenParams;
    RaiseComplaintScreen: { referenceId?: string } | undefined;
    TopupListScreen: undefined;
    SingleServiceScreen: {
        serviceId: number | string;
        displayName: string;
    };
    NinepayPaymentServiceScreen: undefined;
    AllSubServicesScreen: {
        service: ServiceDisplay;
    };
    RechargeFinalFormScreen: {
        serviceId: number | string;
        subServiceId: number | string;
        subServiceCode: string;
        displayName: string;
    };
    BbpsBillerScreen: {
        subServiceId: number | string;
        displayName: string;
    };
    BbpsFinalFormScreen: {
        biller: BbpsBillerResponse;
        displayName: string;
    };
    BbpsBillDetailsScreen: {
        billFetchResponse: BbpsFetchBillResponse;
        billerMetadata: BbpsMetadataBiller;
        serviceId: number | string;
        subServiceId: number | string;
        billerName: string;
        billerIcon: string | null;
        customerMobile: string;
        customerEmail: string;
        isDirectPay?: boolean;
    };
};

export const Stack = createNativeStackNavigator<AuthStackParamList>();
export const MainStackNav = createNativeStackNavigator<ContentStackParamList>();

// Stack Navigation Helper
export type StackNavigation<Screen extends keyof AuthStackParamList> =
    NativeStackNavigationProp<AuthStackParamList, Screen>;

export type BottomTabParamList = {
    HomeScreen: undefined;
    ServicesScreen: undefined;
    WalletScreen: undefined;
    HistoryScreen: undefined;
    ProfileScreen: undefined;
};

export const Tab = createBottomTabNavigator<BottomTabParamList>();

export type TabNavigation<Screen extends keyof BottomTabParamList> =
    BottomTabNavigationProp<BottomTabParamList, Screen>;
