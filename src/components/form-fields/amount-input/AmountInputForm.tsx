/**React Imports */
import React from 'react';

/**Library */
import { Controller } from 'react-hook-form';

/**Components */
import DepositAmountForm, {
    type DepositQuickAmount,
} from '@comp/deposit-amount-form';

/*Types*/
interface AmountInputFormProps {
    name: string;
    control: any;
    quickAmounts?: DepositQuickAmount[];
    onQuickAmountSelect?: (item: DepositQuickAmount) => void;
}

const AmountInputForm: React.FC<AmountInputFormProps> = ({
    name,
    control,
    quickAmounts,
    onQuickAmountSelect,
}) => {
    return (
        <Controller
            control={control}
            name={name}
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
