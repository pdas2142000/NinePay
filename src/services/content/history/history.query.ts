import { useQuery } from '@tanstack/react-query';
import {
    TransactionHistoryProps,
    TransactionHistoryResponse,
} from '../../../models/content-models/history/history.modal';
import { TransactionHistory } from './history.api';
import { queryKeys } from '../../config/queryKeys';

export const useTransactionHistory = ({
    userId,
    selectedType,
    filterData,
}: TransactionHistoryProps) => {
    return useQuery<TransactionHistoryResponse>({
        queryKey: queryKeys.TransactionHistoryKey(
            userId ?? '',
            selectedType ?? '',
            filterData,
        ),
        queryFn: () =>
            TransactionHistory(userId!, selectedType ?? '', filterData),
        enabled: !!userId,
    });
};
