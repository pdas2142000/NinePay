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

/**Utils */
import { handleApiError } from '@utils';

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
    const { userId } = useAuth();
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

        const payload: BbpsFetchBillPayload = {
            billerId: biller.providerBillerId,
            customerMobile: '7207055501',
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

        fetchBill(payload, {
            onSuccess: (response) => {
                if (
                    response.responseCode !== '000' ||
                    !response.billerResponse
                ) {
                    showToast('error', 'Unable to fetch bill details.');
                    return;
                }
                showToast('success', 'Bill fetched successfully.');
                navigate('BbpsBillDetailsScreen', {
                    billFetchResponse: response,
                    billerTimeoutMinutes: biller.billerTimeoutMinutes,
                    billerName: biller.billerName,
                    billerIcon: biller.billerIcon,
                });
            },
            onError: (error) => {
                handleApiError(
                    error,
                    showToast,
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
        onSubmit,
    };
};

export default useBbpsFinalFormViewModel;
