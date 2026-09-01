/**React Imports */
import React from 'react';

/**Components */
import InstructionContent, {
    InstructionSection,
} from '@comp/instruction-content';

const sections: InstructionSection[] = [
    {
        title: 'Steps to recharge',
        items: [
            'Transfer the desired amount to the displayed NinePay bank account.',
            'Save the transaction receipt or payment confirmation.',
            'Fill in the required deposit details accurately.',
            'Upload your payment receipt.',
            'Submit your request for verification.',
            'After verification, the amount is added to your wallet.',
        ],
    },
    {
        title: 'Required details',
        items: [
            'Deposit Mode â€” Select the payment method used.',
            'Transaction Date â€” Select the transfer date.',
            'Amount â€” Enter the exact amount transferred.',
            "Depositor Name â€” Enter the account holder's name used for the transfer.",
            'Branch Location â€” Enter the branch location if applicable.',
            'IFSC Code â€” Enter the branch IFSC code if applicable.',
            'Receipt â€” Upload a clear image or transaction screenshot.',
            'Remarks â€” Add extra information if required (optional).',
        ],
    },
    {
        title: 'Important notes',
        items: [
            'Transfer only to the bank account displayed in the app.',
            'Ensure submitted details match your transaction receipt.',
            'Upload a clear and readable receipt or screenshot.',
            'Incorrect or incomplete information may delay verification.',
            'Keep the receipt until the wallet amount is credited.',
            'Contact support if verification exceeds the expected time.',
        ],
    },
];

const UseOfBankAccount = () => (
    <InstructionContent
        description="Transfer to the displayed NinePay bank account, then submit the payment details for verification."
        sections={sections}
    />
);

export default UseOfBankAccount;
