/**React Imports */
import { useEffect } from 'react';

/**Library */
import { useNavigation, useRoute } from '@react-navigation/native';

/**Local Import */
import { TrackDetailsRouteProp } from '../model/trackDetails.model';
import {
    useAirpaySingleStatus,
    useCommercialCalculation,
    usePaymentRequestDetails,
    useRechargeDetails,
    useServiceRechargeDetails,
    useSupportTicketDetails,
    useWithdrawalDetails,
} from '../api/trackDetails.query';
import { getStatusColor } from '@utils';
import { navigate } from '@navigation/navigationService';
import { trackRequestSingleKeys } from '@features/retailer/shared/api/retailerShared.key';
import { trackRequestKeys } from '../../track-request-screen/api/trackRequest.key';
import { historyDetailsKeys } from '../../history-details-screen/api/historyDetails.key';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import {
    useInvalidateQueries,
    usePullToRefresh,
    useScrollHandler,
} from '@hooks';

/**Icons */

const useTrackDetailsViewModel = () => {
    const route = useRoute<TrackDetailsRouteProp>();
    const {
        id,
        ref,
        type,
        backToProfile,
        headerType,
        billPaymentData,
        complaintData,
    } = route.params;

    const isHistoryDetails = type === 'BBPS_HISTORY' && !!billPaymentData;
    const isComplaintDetails = type === 'COMPLAINT' && !!complaintData;
    const isServiceRechargeDetails = type === 'RECHARGE_HISTORY';

    const navigation = useNavigation<any>();
    const { userId } = useAuth();
    const serviceRechargeQuery = useServiceRechargeDetails(userId, id, type);
    const commercialTransactionCustomId =
        type === 'BBPS_HISTORY'
            ? billPaymentData?.ninepayTransctionCustomId
            : serviceRechargeQuery.data?.requestId;
    const commercialCalculationQuery = useCommercialCalculation(
        userId,
        commercialTransactionCustomId,
    );

    /**Hook */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { invalidate } = useInvalidateQueries();

    /**
     * Services
     */
    // Support ticket
    const {
        data: supportDetailsData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
        isSuccess: supportSuccess,
        isFetchedAfterMount: supportFetched,
        dataUpdatedAt: supportUpdatedAt,
    } = useSupportTicketDetails(id, type);

    // Recharge ticket
    const {
        data: rechargeDetailsData,
        refetch: rechargeRefetch,
        isLoading: rechargeLoading,
        isError: rechargeError,
        isSuccess: rechargeSuccess,
        isFetchedAfterMount: rechargeFetched,
        dataUpdatedAt: rechargeUpdatedAt,
    } = useRechargeDetails(id, type, headerType);

    const {
        data: withdrawalDetailsData,
        refetch: withdrawalRefetch,
        isLoading: withdrawalLoading,
        isError: withdrawalError,
        isSuccess: withdrawalSuccess,
        isFetchedAfterMount: withdrawalFetched,
        dataUpdatedAt: withdrawalUpdatedAt,
    } = useWithdrawalDetails(id, type);

    const {
        data: paymentRequestDetailsData,
        refetch: paymentRequestRefetch,
        isLoading: paymentRequestLoading,
        isError: paymentRequestError,
        isSuccess: paymentRequestSuccess,
        isFetchedAfterMount: paymentRequestFetched,
        dataUpdatedAt: paymentRequestUpdatedAt,
    } = usePaymentRequestDetails(userId, id, type);

    const {
        data: airpayDetailsData,
        refetch: airpayRefetch,
        isLoading: airpayLoading,
        isError: airpayError,
        isSuccess: airpaySuccess,
        isFetchedAfterMount: airpayFetched,
        dataUpdatedAt: airpayUpdatedAt,
    } = useAirpaySingleStatus({ userId, orderId: id, headerType });

    const detailsResult = isServiceRechargeDetails
        ? ([
              serviceRechargeQuery.isSuccess,
              serviceRechargeQuery.isFetchedAfterMount,
              serviceRechargeQuery.dataUpdatedAt,
          ] as const)
        : type === 'SUPPORT'
        ? ([supportSuccess, supportFetched, supportUpdatedAt] as const)
        : type === 'WITHDRAWAL'
        ? ([withdrawalSuccess, withdrawalFetched, withdrawalUpdatedAt] as const)
        : type === 'PAYMENT_REQUEST'
        ? ([
              paymentRequestSuccess,
              paymentRequestFetched,
              paymentRequestUpdatedAt,
          ] as const)
        : type === 'RECHARGE'
        ? headerType === 'online'
            ? ([airpaySuccess, airpayFetched, airpayUpdatedAt] as const)
            : ([rechargeSuccess, rechargeFetched, rechargeUpdatedAt] as const)
        : ([false, false, 0] as const);
    const [detailsSuccess, detailsFetched, detailsUpdatedAt] = detailsResult;

    /** Refresh the matching list only after a successful details fetch. */
    useEffect(() => {
        if (!userId || !detailsSuccess || !detailsFetched || !detailsUpdatedAt)
            return;

        if (type === 'RECHARGE_HISTORY') {
            invalidate(historyDetailsKeys.recharge(userId));
        } else if (type === 'SUPPORT') {
            invalidate(trackRequestSingleKeys.supportBase(userId));
        } else if (type === 'RECHARGE') {
            invalidate(
                headerType === 'online'
                    ? trackRequestSingleKeys.paymentHistory(userId)
                    : trackRequestSingleKeys.recharge(userId),
            );
        } else if (type === 'WITHDRAWAL') {
            invalidate(trackRequestKeys.withdrawBase(userId));
        } else if (type === 'PAYMENT_REQUEST') {
            invalidate(trackRequestSingleKeys.paymentRequests(userId));
        }
    }, [
        detailsSuccess,
        detailsFetched,
        detailsUpdatedAt,
        headerType,
        invalidate,
        type,
        userId,
    ]);

    /** Type data menupulation*/
    const refetch = isServiceRechargeDetails
        ? serviceRechargeQuery.refetch
        : type === 'WITHDRAWAL'
        ? withdrawalRefetch
        : type === 'PAYMENT_REQUEST'
        ? paymentRequestRefetch
        : type === 'RECHARGE'
        ? headerType === 'online'
            ? airpayRefetch
            : rechargeRefetch
        : supportRefetch;

    const isLoading = isServiceRechargeDetails
        ? serviceRechargeQuery.isLoading
        : type === 'WITHDRAWAL'
        ? withdrawalLoading
        : type === 'PAYMENT_REQUEST'
        ? paymentRequestLoading
        : type === 'RECHARGE'
        ? headerType === 'online'
            ? airpayLoading
            : rechargeLoading
        : supportLoading;

    const isError = isServiceRechargeDetails
        ? serviceRechargeQuery.isError
        : type === 'WITHDRAWAL'
        ? withdrawalError
        : type === 'PAYMENT_REQUEST'
        ? paymentRequestError
        : type === 'RECHARGE'
        ? headerType === 'online'
            ? airpayError
            : rechargeError
        : supportError;

    /**Refresh */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    /**
     * check draft Status every tab list
     */
    const isDraftStatus =
        type === 'SUPPORT'
            ? supportDetailsData?.status === 'DRAFT'
            : type === 'RECHARGE'
            ? rechargeDetailsData?.status === 'DRAFT'
            : false;

    /**
     * Final Submit
     */
    const ClickFinalSubmit = () => {
        navigate('HelpCenterScreen', {
            ticketId: supportDetailsData?.ticketId,
        });
    };

    const fetchCommercialDetails = async () => {
        if (!commercialTransactionCustomId) return;
        await commercialCalculationQuery.refetch();
    };

    const onBackNavigate = () => {
        if (backToProfile) {
            navigation.reset({
                index: 0,
                routes: [
                    {
                        name: 'BottomNavigation',
                        params: { screen: 'HomeScreen' },
                    },
                ],
            });
            return;
        }

        navigation.popToTop();
        navigation.navigate('ProfileScreen');
    };

    return {
        type,
        isServiceRechargeDetails,
        serviceRechargeDetailsData: serviceRechargeQuery.data,
        scrollY,
        onScroll,
        scrollRef,
        headerText: isHistoryDetails
            ? 'Bill Payment Details'
            : isComplaintDetails
            ? 'Complaint Details'
            : type === 'SUPPORT'
            ? ref
            : type === 'WITHDRAWAL'
            ? 'Withdrawal Details'
            : type === 'PAYMENT_REQUEST'
            ? 'Payment Request Details'
            : 'Recharge Details',
        ClickFinalSubmit,
        isDraftStatus,
        refreshing,
        onRefresh,
        isLoading,
        isError,
        getStatusColor,
        supportDetailsData,
        rechargeDetailsData:
            headerType === 'online' ? airpayDetailsData : rechargeDetailsData,
        withdrawalDetailsData,
        paymentRequestDetailsData,
        backToProfile,
        onBackNavigate,
        headerType,
        billPaymentData,
        isHistoryDetails,
        complaintData,
        isComplaintDetails,
        commercialDetails: commercialCalculationQuery.data
            ? {
                  items: [
                      {
                          label: 'Gross Commission',
                          value: commercialCalculationQuery.data
                              .totalGrossCommission,
                      },
                      {
                          label: 'GST',
                          value: commercialCalculationQuery.data.totalGstAmount,
                      },
                      {
                          label: 'TDS',
                          value: commercialCalculationQuery.data.totalTdsAmount,
                      },
                      {
                          label: 'Total Tax',
                          value: commercialCalculationQuery.data.totalTaxAmount,
                      },
                  ],
                  total: commercialCalculationQuery.data.totalNetCommission,
                  totalLabel: 'Net Commission',
              }
            : null,
        fetchCommercialDetails,
    };
};

export default useTrackDetailsViewModel;
