interface DropdownItem {
    id: string;
    value: string;
}

export const HelpCenterCategoryOptions: DropdownItem[] = [
    { id: 'WALLET', value: 'Wallet' },
    { id: 'TRANSACTION', value: 'Transaction' },
    { id: 'WITHDRAW', value: 'Withdraw' },
    { id: 'KYC', value: 'KYC' },
    { id: 'TECHNICAL', value: 'Technical' },
    { id: 'OTHER', value: 'Other' },
    { id: 'SERVICES', value: 'Services' },
];

interface SubCategory {
    id: string;
    subCategories: DropdownItem[];
}
export const HelpCenterSubCategoryOptions: SubCategory[] = [
    {
        id: 'WALLET',
        subCategories: [
            { id: 'BALANCE_NOT_UPDATED', value: 'Balance Not Updated' },
            { id: 'MONEY_NOT_RECEIVED', value: 'Money Not Received' },
            { id: 'MONEY_DEDUCTED', value: 'Money Deducted Unexpectedly' },
            { id: 'WALLET_LOCKED', value: 'Wallet Locked' },
            { id: 'WALLET_VERIFICATION', value: 'Wallet Verification Issue' },
        ],
    },
    {
        id: 'TRANSACTION',
        subCategories: [
            { id: 'PENDING_TRANSACTION', value: 'Pending Transaction' },
            { id: 'FAILED_TRANSACTION', value: 'Failed Transaction' },
            { id: 'WRONG_RECIPIENT', value: 'Sent to Wrong Recipient' },
            { id: 'DUPLICATE_TRANSACTION', value: 'Duplicate Transaction' },
            { id: 'TRANSACTION_HISTORY', value: 'Transaction History Issue' },
        ],
    },
    {
        id: 'WITHDRAW',
        subCategories: [
            { id: 'WITHDRAW_PENDING', value: 'Withdrawal Pending' },
            { id: 'WITHDRAW_FAILED', value: 'Withdrawal Failed' },
            { id: 'BANK_NOT_CREDITED', value: 'Bank Account Not Credited' },
            { id: 'WITHDRAW_LIMIT', value: 'Withdrawal Limit Issue' },
            { id: 'BANK_ACCOUNT_ERROR', value: 'Bank Account Issue' },
        ],
    },
    {
        id: 'KYC',
        subCategories: [
            { id: 'DOCUMENT_REJECTED', value: 'Document Rejected' },
            { id: 'KYC_PENDING', value: 'KYC Verification Pending' },
            { id: 'NAME_MISMATCH', value: 'Name Mismatch' },
            { id: 'UPDATE_KYC', value: 'Update KYC Information' },
            { id: 'KYC_NOT_APPROVED', value: 'KYC Not Approved' },
        ],
    },
    {
        id: 'TECHNICAL',
        subCategories: [
            { id: 'APP_CRASH', value: 'App Crashing' },
            { id: 'LOGIN_ISSUE', value: 'Login Issue' },
            { id: 'OTP_NOT_RECEIVED', value: 'OTP Not Received' },
            { id: 'SLOW_PERFORMANCE', value: 'Slow Performance' },
            { id: 'FEATURE_NOT_WORKING', value: 'Feature Not Working' },
        ],
    },
    {
        id: 'SERVICES',
        subCategories: [
            { id: 'BILL_PAYMENT', value: 'Bill Payment Issue' },
            { id: 'MOBILE_RECHARGE', value: 'Mobile Recharge Issue' },
            { id: 'SERVICE_UNAVAILABLE', value: 'Service Unavailable' },
            { id: 'CASHBACK_REWARD', value: 'Cashback / Reward Issue' },
            { id: 'SUBSCRIPTION_ISSUE', value: 'Subscription Issue' },
        ],
    },
    {
        id: 'OTHER',
        subCategories: [
            { id: 'GENERAL_QUERY', value: 'General Query' },
            { id: 'ACCOUNT_ISSUE', value: 'Account Issue' },
            { id: 'SECURITY_CONCERN', value: 'Security Concern' },
            { id: 'FEEDBACK', value: 'Feedback / Suggestion' },
            { id: 'OTHER_ISSUE', value: 'Other Issue' },
        ],
    },
];
