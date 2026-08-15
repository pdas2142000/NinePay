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
            'Enter the amount you want to add to your wallet.',
            'Choose your preferred payment method.',
            'Complete the payment securely.',
            'Your wallet balance updates automatically after successful payment.',
        ],
    },
    {
        title: 'Supported payment methods',
        items: ['UPI', 'Debit Card', 'Credit Card', 'Net Banking'],
    },
    {
        title: 'Important information',
        items: [
            'Balance is added only after payment confirmation.',
            'Payments are usually instant but may occasionally take a few minutes.',
            'Do not close the app while your payment is processing.',
            'If money is deducted but the balance is not updated, wait a few minutes and refresh.',
            'Failed or cancelled payments are not credited.',
            'Contact support if the issue persists.',
        ],
    },
];

const OnlineInfo = () => (
    <InstructionContent
        description="Add money instantly using NinePay's secure online payment system."
        sections={sections}
    />
);

export default OnlineInfo;
