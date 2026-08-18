/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import DeviceInfo from 'react-native-device-info';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import { useCurrentBillerMetadata } from '../api/bbpsFinalForm.query';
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
    const { userId, phone_number } = useAuth();

    const {
        data: billerMetadata,
        isLoading,
        isError,
    } = useCurrentBillerMetadata(userId, biller.id);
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
                    paymentChannelName.toUpperCase() === 'MOB',
            ) ?? false,
        [metadataBiller],
    );

    /**
     * Handle form submit
     */
    const onSubmit = handleSubmit(async (data) => {
        if (!isMobileChannelSupported) return;

        const [ip, deviceId] = await Promise.all([
            DeviceInfo.getIpAddress().catch(() => ''),
            DeviceInfo.getUniqueId().catch(() => ''),
        ]);

        const payload: BbpsFetchBillPayload = {
            billerId: biller.providerBillerId,
            customerMobile: phone_number ?? '',
            device: {
                initChannel: 'MOB',
                ip,
                imei: deviceId,
                os: DeviceInfo.getSystemName().toLowerCase(),
                app: DeviceInfo.getApplicationName(),
            },
            inputParams: inputParams.map(({ paramName }) => ({
                paramName,
                paramValue: String(data[paramName] ?? ''),
            })),
        };

        console.log('payload', payload);
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        displayName,
        billerMetadata,
        inputParams,
        isMobileChannelSupported,
        control,
        isLoading,
        isError,
        onSubmit,
    };
};

export default useBbpsFinalFormViewModel;
