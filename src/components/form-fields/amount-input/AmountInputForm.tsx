/**React Imports */
import React from 'react';

/**Library */
import { Controller } from 'react-hook-form';
import type { RegisterOptions } from 'react-hook-form';

/**Components */
import DepositAmountForm, {
    type DepositQuickAmount,
} from '@comp/deposit-amount-form';

/*Types*/
interface AmountInputFormProps {
    name: string;
    control: any;
    rules?: RegisterOptions;
    quickAmounts?: DepositQuickAmount[];
    onQuickAmountSelect?: (item: DepositQuickAmount) => void;
}

const AmountInputForm: React.FC<AmountInputFormProps> = ({
    name,
    control,
    rules,
    quickAmounts,
    onQuickAmountSelect,
}) => {
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
            }) => {
                return (
                    <DepositAmountForm
                        value={String(value ?? '')}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        quickAmounts={quickAmounts}
                        onQuickAmountSelect={onQuickAmountSelect}
                        hasError={Boolean(error)}
                        errorText={error?.message}
                    />
                );
            }}
        />
    );
};

export default AmountInputForm;
