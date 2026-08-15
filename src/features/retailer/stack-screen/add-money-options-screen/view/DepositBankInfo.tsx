/**React Imports */
import React from 'react';

/**Components */
import InstructionContent, {
    InstructionSection,
} from '@comp/instruction-content';

const sections: InstructionSection[] = [
    {
        title: 'How it works',
        items: [
            'Deposit money into the provided bank account.',
            'Keep your deposit receipt or transaction proof.',
            'Fill in the required deposit details.',
            'Submit your request for verification.',
            'Once approved, the amount is credited to your wallet.',
        ],
    },
    {
        title: 'Required information',
        items: [
            'Deposit Mode â€” Select how the deposit was completed.',
            'Branch Location â€” Enter the bank branch location.',
            'Deposit Receipt â€” Upload a clear image of the receipt.',
            'Deposit Date â€” Select the date of deposit.',
            'IFSC Code â€” Enter the branch IFSC code.',
            'Depositor Name â€” Enter the name used during deposit.',
            'Amount â€” Enter the exact deposited amount.',
            'Note â€” Add extra information if required (optional).',
        ],
    },
    {
        title: 'Important information',
        items: [
            'Ensure all details match your receipt.',
            'Receipt images must be clear and readable.',
            'Incorrect details may delay verification.',
            'Wallet credit is processed after successful review.',
            'Keep your original receipt until the wallet is credited.',
            'Contact support if verification takes longer than expected.',
        ],
    },
];

const DepositBankInfo = () => (
    <InstructionContent
        description="Deposit into the provided bank account and submit the details to receive wallet balance after verification."
        sections={sections}
    />
);

export default DepositBankInfo;
