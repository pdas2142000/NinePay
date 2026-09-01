/**Library */
import { useMutation } from '@tanstack/react-query';

/**Local Imports */
import { withdrawMoneyOffline } from './withdrawMoneyOffline.api';

export const useWithdrawMoneyOfflineMutation = () =>
    useMutation({
        mutationFn: withdrawMoneyOffline,
    });
