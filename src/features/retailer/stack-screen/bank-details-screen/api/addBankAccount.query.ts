/** Library */
import { useMutation } from '@tanstack/react-query';

/** Local Imports */
import {
    addUserBankAccount,
    deleteUserBankAccount,
    setUserPrimaryBankAccount,
} from './addBankAccount.api';
import {
    AddBankAccountMutationParams,
    DeleteBankAccountMutationParams,
    SetPrimaryBankAccountMutationParams,
} from '../model/addBankAccount.model';

/** Add user bank account */
export const useAddUserBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: AddBankAccountMutationParams) =>
            addUserBankAccount(params),
    });
};

/** Delete user bank account */
export const useDeleteUserBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: DeleteBankAccountMutationParams) =>
            deleteUserBankAccount(params),
    });
};

/** Set primary bank account */
export const useSetPrimaryBankAccountMutation = () => {
    return useMutation({
        mutationFn: (params: SetPrimaryBankAccountMutationParams) =>
            setUserPrimaryBankAccount(params),
    });
};
