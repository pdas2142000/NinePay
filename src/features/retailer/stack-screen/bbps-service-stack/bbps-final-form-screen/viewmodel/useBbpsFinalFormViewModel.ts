/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import DeviceInfo from 'react-native-device-info';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';
import { navigate } from '@navigation/navigationService';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';

/**Local Imports */
import {
    useCurrentBillerMetadata,
    useFetchBbpsBill,
} from '../api/bbpsFinalForm.query';
import type {
    BbpsDynamicFormValues,
    BbpsFetchBillPayload,
} from '../model/bbpsFinalForm.model';

type BbpsFinalFormRoute = RouteProp<
    ContentStackParamList,
    'BbpsFinalFormScreen'
>;

const useBbpsFinalFormViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { biller, displayName } = useRoute<BbpsFinalFormRoute>().params;
    const { userId, phone_number, extractUserData } = useAuth();
    const { showToast } = useToast();

    const {
        data: billerMetadata,
        isLoading,
        isError,
    } = useCurrentBillerMetadata(userId, biller.id);

    const {
        mutate: fetchBill,
        data: billFetchResponse,
        isPending: isBillFetchPending,
    } = useFetchBbpsBill();

    const { control, handleSubmit } = useForm<BbpsDynamicFormValues>({
        mode: 'onChange',
        defaultValues: {},
    });

    /**
     * Get metadata for the current biller
     */
    const metadataBiller = useMemo(
        () =>
            billerMetadata?.jsonData.biller?.find(
                (item) => item.billerId === biller.providerBillerId,
            ) ?? billerMetadata?.jsonData.biller?.[0],
        [biller.providerBillerId, billerMetadata],
    );

    /**
     * Get input params for the current biller
     */
    const inputParams = useMemo(() => {
        return (metadataBiller?.billerInputParams?.paramsList ?? []).filter(
            (param) =>
                param.visibility === true ||
                String(param.visibility).toLowerCase() === 'true',
        );
    }, [metadataBiller]);

    const isDirectPay =
        metadataBiller?.billerFetchRequiremet?.toUpperCase() ===
        'NOT_SUPPORTED';

    const agentPaymentChannel = useMemo(
        () =>
            metadataBiller?.billerPaymentChannels?.paymentChannelList?.find(
                ({ paymentChannelName }) =>
                    paymentChannelName.toUpperCase() === 'AGT',
            ),
        [metadataBiller],
    );
    /**
     * Check if mobile channel is supported
     */
    const isMobileChannelSupported = useMemo(
        () =>
            metadataBiller?.billerPaymentChannels?.paymentChannelList?.some(
                ({ paymentChannelName }) =>
                    paymentChannelName.toUpperCase() === 'AGT',
            ) ?? false,
        [metadataBiller],
    );

    /**
     * Handle form submit
     */
    const onSubmit = handleSubmit(async (data) => {
        if (!isMobileChannelSupported) return;

        const ip = await DeviceInfo.getIpAddress().catch(() => '');
        const customerMobile = String(phone_number ?? '')
            .replace(/\D/g, '')
            .slice(-10);
        const customerEmail = extractUserData()?.email ?? '';

        const payload: BbpsFetchBillPayload = {
            userId: userId ?? '',
            billerId: biller.providerBillerId,
            subServiceId: biller.subServiceId,
            customerMobile,
            device: {
                initChannel: 'AGT',
                ip,
                os: DeviceInfo.getSystemName().toLowerCase(),
                app: 'NINEPAY',
            },
            inputParams: inputParams.map(({ paramName }) => ({
                paramName,
                paramValue: String(data[paramName] ?? ''),
            })),
        };

        if (isDirectPay) {
            const minimumAmountPaise = Number(
                agentPaymentChannel?.minAmount ?? 0,
            );
            const amountPaise =
                Number.isFinite(minimumAmountPaise) && minimumAmountPaise > 0
                    ? minimumAmountPaise
                    : 0;
            navigate('BbpsBillDetailsScreen', {
                billFetchResponse: {
                    responseCode: '000',
                    errorInfo: null,
                    inputParams: { input: payload.inputParams },
                    billerResponse: {
                        amountOptions: null,
                        billAmount: String(amountPaise),
                        billDate: null,
                        billNumber: null,
                        billPeriod: null,
                        customerName: null,
                        dueDate: null,
                    },
                    additionalInfo: null,
                },
                billerMetadata: metadataBiller,
                serviceId: biller.serviceId,
                subServiceId: biller.subServiceId,
                billerName: biller.billerName,
                billerIcon: biller.billerIcon,
                customerMobile,
                customerEmail,
                isDirectPay: true,
            });
            return;
        }

        fetchBill(payload, {
            onSuccess: (response) => {
                if (
                    response.responseCode !== '000' ||
                    !response.billerResponse
                ) {
                    showToast(
                        'error',
                        response.errorInfo?.errorMessage ??
                            'Unable to fetch bill details. Please try again.',
                    );
                    return;
                }
                showToast('success', 'Bill fetched successfully.');
                navigate('BbpsBillDetailsScreen', {
                    billFetchResponse: response,
                    billerMetadata: metadataBiller,
                    serviceId: biller.serviceId,
                    subServiceId: biller.subServiceId,
                    billerName: biller.billerName,
                    billerIcon: biller.billerIcon,
                    customerMobile,
                    customerEmail,
                });
            },
            onError: (error) => {
                showToast(
                    'error',
                    error?.message ??
                        'Unable to fetch bill details. Please try again.',
                );
            },
        });
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        displayName,
        billerMetadata,
        billFetchResponse,
        inputParams,
        isMobileChannelSupported,
        control,
        isLoading,
        isError,
        isBillFetchPending,
        isDirectPay,
        onSubmit,
    };
};

export default useBbpsFinalFormViewModel;
