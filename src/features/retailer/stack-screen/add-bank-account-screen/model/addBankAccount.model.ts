/** Bank Account Item */
export interface BankAccountItem {
    bankDetailsId: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branchName: string;
    branchCity: string;
    branchAddress: string;
    createdAt: string;
    isPrimary: boolean;
}

/** User Bank Accounts Response */
export interface UserBankAccountsResponse {
    userId: string;
    banks: BankAccountItem[];
}

/** Add Bank Account Payload */
export interface AddBankAccountPayload {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branchName: string;
    branchCity: string;
    branchAddress: string;
}

/** Add Bank Account Mutation Params */
export interface AddBankAccountMutationParams {
    userId: string;
    payload: AddBankAccountPayload;
}

/** Delete Bank Account Mutation Params */
export interface DeleteBankAccountMutationParams {
    userId: string;
    bankDetailsId: string;
}

/** Delete Bank Account Response */
export interface DeleteBankAccountResponse {
    bankDetailsId: string;
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    message: string;
}

/** Set Primary Bank Account Mutation Params */
export interface SetPrimaryBankAccountMutationParams {
    userId: string;
    bankDetailsId: string;
}

/** Set Primary Bank Account Response */
export type SetPrimaryBankAccountResponse = BankAccountItem;
