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
import useAttachmentPreviewViewModel from './useAttachmentPreviewViewModel';
import type { RechargeRequestDetailsResponse } from '@features/retailer/shared/model/retailerShared.model';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Hooks */
import {
    useInvalidateQueries,
    usePullToRefresh,
    useScrollHandler,
} from '@hooks';

const useTrackDetailsViewModel = () => {
    /** Route and screen context */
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
    const isStaticDetailsScreen = isHistoryDetails || isComplaintDetails;

    const navigation = useNavigation<any>();
    const { userId } = useAuth();

    /** Shared screen state */
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { invalidate } = useInvalidateQueries();

    /**
     * Loads the request-specific data. Only the query matching `type` is
     * enabled inside the API hooks; the others remain idle.
     */
    const serviceRechargeQuery = useServiceRechargeDetails(userId, id, type);

    // Commercial data is used by BBPS history and service recharge details.
    const commercialTransactionCustomId =
        type === 'BBPS_HISTORY'
            ? billPaymentData?.ninepayTransctionCustomId
            : serviceRechargeQuery.data?.requestId;
    const commercialCalculationQuery = useCommercialCalculation(
        userId,
        commercialTransactionCustomId,
    );

    // Support request details and draft state.
    const {
        data: supportDetailsData,
        refetch: supportRefetch,
        isLoading: supportLoading,
        isError: supportError,
        isSuccess: supportSuccess,
        isFetchedAfterMount: supportFetched,
        dataUpdatedAt: supportUpdatedAt,
    } = useSupportTicketDetails(id, type);

    // Manual recharge request details and draft state.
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

    // Cash payment request details, including calculation and proof URL.
    const {
        data: paymentRequestDetailsData,
        refetch: paymentRequestRefetch,
        isLoading: paymentRequestLoading,
        isError: paymentRequestError,
        isSuccess: paymentRequestSuccess,
        isFetchedAfterMount: paymentRequestFetched,
        dataUpdatedAt: paymentRequestUpdatedAt,
    } = usePaymentRequestDetails(userId, id, type);

    // Online recharge details are loaded through the Airpay status endpoint.
    const {
        data: airpayDetailsData,
        refetch: airpayRefetch,
        isLoading: airpayLoading,
        isError: airpayError,
        isSuccess: airpaySuccess,
        isFetchedAfterMount: airpayFetched,
        dataUpdatedAt: airpayUpdatedAt,
    } = useAirpaySingleStatus({ userId, orderId: id, headerType });

    /** Attachment data and preview state */
    const attachmentPreview = useAttachmentPreviewViewModel({
        type,
        supportDetails: supportDetailsData,
        rechargeDetails:
            type === 'RECHARGE' && headerType !== 'online'
                ? (rechargeDetailsData as
                      | RechargeRequestDetailsResponse
                      | undefined)
                : undefined,
        withdrawalDetails: withdrawalDetailsData,
        paymentRequestDetails: paymentRequestDetailsData,
    });

    /**
     * Normalizes query state so the list that opened this screen can be
     * refreshed after its details have been fetched successfully.
     */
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

    /** Keep the source list in sync after details are fetched successfully. */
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

    /**
     * Selects the active query controls for this request type. This keeps
     * pull-to-refresh independent from the individual API implementations.
     */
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

    // The screen loader follows the active request query only.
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

    // The screen error state also follows the active request query only.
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

    /** Pull-to-refresh state for the active details query. */
    const { refreshing, onRefresh } = usePullToRefresh([refetch]);

    /** Draft requests can be submitted from the details screen. */
    const isDraftStatus =
        type === 'SUPPORT'
            ? supportDetailsData?.status === 'DRAFT'
            : type === 'RECHARGE'
            ? rechargeDetailsData?.status === 'DRAFT'
            : false;

    /** Sends a draft support request back to the Help Center flow. */
    const handleFinalSubmit = () => {
        navigate('HelpCenterScreen', {
            ticketId: supportDetailsData?.ticketId,
        });
    };

    /** Loads the optional commercial breakdown on demand. */
    const fetchCommercialDetails = async () => {
        if (!commercialTransactionCustomId) return;
        await commercialCalculationQuery.refetch();
    };

    /** Handles the nested profile back-stack behavior. */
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

    /**
     * UI decisions derived from request data. The screen consumes these flags
     * without duplicating status, type, or header rules in JSX.
     */
    const showAttachments =
        !isStaticDetailsScreen &&
        (type === 'PAYMENT_REQUEST'
            ? paymentRequestDetailsData?.status === 'SUCCESS' &&
              Boolean(paymentRequestDetailsData.paymentProofUrl)
            : type !== 'RECHARGE_HISTORY') &&
        headerType !== 'online';

    const showCommercialDetails =
        type === 'BBPS_HISTORY' ||
        (type === 'RECHARGE_HISTORY' &&
            serviceRechargeQuery.data?.status === 'SUCCESS');

    const headerText = isHistoryDetails
        ? 'Bill Payment Details'
        : isComplaintDetails
        ? 'Complaint Details'
        : type === 'SUPPORT'
        ? ref
        : type === 'WITHDRAWAL'
        ? 'Withdrawal Details'
        : type === 'PAYMENT_REQUEST'
        ? 'Payment Request Details'
        : 'Recharge Details';

    // Converts the API response to the generic breakdown component contract.
    const commercialDetails = commercialCalculationQuery.data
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
        : null;

    return {
        type,
        isServiceRechargeDetails,
        isStaticDetailsScreen,
        showAttachments,
        showCommercialDetails,
        attachmentPreview,
        serviceRechargeDetailsData: serviceRechargeQuery.data,
        scrollY,
        onScroll,
        scrollRef,
        headerText,
        handleFinalSubmit,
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
        commercialDetails,
        fetchCommercialDetails,
    };
};

export default useTrackDetailsViewModel;
