import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@store/auth-session/authSession.selector';
import { useToast } from '@store/toast/toast.selector';
import { useCreateRecharge } from '../api/rechargeFinalForm.query';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { useScrollHandler } from '@hooks';
import type { ContentStackParamList } from '@navigation/navigationTypes';
import { getSubServiceIcon } from '@features/retailer/tab-screen/home-screen/helper/subServiceIcons';

interface RechargeFormValues {
    customerNumber: string;
    amount: string;
}

const useRechargeFinalFormViewModel = () => {
    const { serviceId, subServiceId, subServiceCode, displayName } =
        useRoute<RouteProp<ContentStackParamList, 'RechargeFinalFormScreen'>>()
            .params;

    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { control, handleSubmit } = useForm<RechargeFormValues>({
        defaultValues: { customerNumber: '', amount: '' },
        mode: 'onTouched',
    });

    const { userId } = useAuth();
    const { showToast } = useToast();
    const queryClient = useQueryClient();
    const { mutate, isPending } = useCreateRecharge(userId);

    const isDth = subServiceCode === 'DTV';
    const isMobile = subServiceCode === 'A';
    const customerLabel = isDth
        ? 'Customer ID'
        : isMobile
        ? 'Phone number'
        : 'Customer number / Subscriber ID';

    const onRecharge = handleSubmit(({ customerNumber, amount }) => {
        if (isPending) return;
        if (!userId) {
            showToast('error', 'Please sign in to recharge.');
            return;
        }
        const rechargeAmount = Number(amount);
        if (!Number.isSafeInteger(rechargeAmount) || rechargeAmount <= 0) {
            showToast('error', 'Enter a valid recharge amount.');
            return;
        }
        mutate(
            {
                accountNumber: customerNumber.trim(),
                amount: rechargeAmount,
                operatorCode: subServiceCode,
                serviceId,
                subServiceId,
            },
            {
                onSuccess: (res) => {
                    const status = res.status?.trim().toUpperCase();
                    if (status === 'FAILED' || status === 'FAILURE') {
                        showToast('error', res.message || 'Recharge failed.');
                        return;
                    }
                    if (status !== 'SUCCESS' && status !== 'SUCCESSFUL') {
                        showToast(
                            'info',
                            res.message ||
                                `Recharge status: ${
                                    res.status || 'Unknown'
                                }. Check transaction history for updates.`,
                        );
                        queryClient.invalidateQueries({
                            queryKey: ['wallet_info'],
                        });
                        return;
                    }
                    showToast(
                        'success',
                        `${res.message || 'Recharge successful.'}${
                            res.live_id ? ` Transaction ID: ${res.live_id}` : ''
                        }`,
                    );
                    queryClient.invalidateQueries({
                        queryKey: ['wallet_info'],
                    });
                },
                onError: (error) => {
                    showToast(
                        'error',
                        error?.message ||
                            'Unable to confirm recharge status. Check transaction history before trying again.',
                    );
                },
            },
        );
    });
    return {
        control,
        serviceIcon: getSubServiceIcon({ subServiceCode }),
        displayName,
        customerLabel,
        isMobile,
        scrollY,
        onScroll,
        scrollRef,
        onRecharge,
        isPending,
    };
};

export default useRechargeFinalFormViewModel;
