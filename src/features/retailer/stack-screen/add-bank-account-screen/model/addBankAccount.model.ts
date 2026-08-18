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
}

export interface UserBankAccountsResponse {
    userId: string;
    banks: BankAccountItem[];
}
