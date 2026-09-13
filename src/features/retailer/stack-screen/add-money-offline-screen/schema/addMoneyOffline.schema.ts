/**Library */
import * as yup from 'yup';

/**Local Import */
import Formfields from '@core/forms/formFields.json';

const fields = Formfields.menual_add_money;

export const RechargeWalletSchema = yup.object().shape({
    amount: yup
        .string()
        .required(fields.amount.errors.required)
        .matches(/^[0-9]+$/, fields.amount.errors.valid)
        .test(
            'min-amount',
            fields.amount.errors.min,
            (value) => !value || Number(value) >= fields.amount.validation.min,
        ),
    deposit_mode: yup.string().required(fields.deposit_mode.errors.required),
    transaction_date: yup
        .object<{ date?: string }>()
        .test(
            'date-required',
            fields.transaction_date.errors.required,
            (value) => Boolean((value as { date?: string } | undefined)?.date),
        ),
    transaction_id: yup
        .string()
        .trim()
        .required(fields.transaction_id.errors.required)
        .when('deposit_mode', {
            is: 'CHEQUE',
            then: (schema) =>
                schema
                    .matches(/^[0-9]+$/, fields.transaction_id.errors.valid)
                    .length(
                        fields.transaction_id.validation.cheque_max,
                        fields.transaction_id.errors.valid,
                    ),
            otherwise: (schema) =>
                schema
                    .min(
                        fields.transaction_id.validation.min,
                        fields.transaction_id.errors.min,
                    )
                    .max(
                        fields.transaction_id.validation.max,
                        fields.transaction_id.errors.max,
                    )
                    .matches(
                        /^[a-zA-Z0-9\s.,'()&/-]+$/,
                        fields.transaction_id.errors.valid,
                    ),
        }),
    note: yup
        .string()
        .trim()
        .required(fields.note.errors.required)
        .min(fields.note.validation.min, fields.note.errors.min)
        .max(fields.note.validation.max, fields.note.errors.max)
        .matches(/^[a-zA-Z0-9\s.,'()&/-]+$/, fields.note.errors.valid),
});

export const DepositSlipSchema = yup.object().shape({
    file: yup
        .object()
        .required(Formfields.menual_deposit_slip.file.errors.required),
});
