import { useMutation } from '@tanstack/react-query';
import { createRecharge } from './rechargeFinalForm.api';
import type {
    RechargeCreatePayload,
    RechargeCreateResponse,
} from '../model/rechargeFinalForm.model';

export const useCreateRecharge = (userId: string | null) =>
    useMutation<RechargeCreateResponse, Error, RechargeCreatePayload>({
        mutationFn: (payload) => {
            if (!userId) throw new Error('Please sign in to recharge.');
            return createRecharge(userId, payload);
        },
        retry: false,
    });
