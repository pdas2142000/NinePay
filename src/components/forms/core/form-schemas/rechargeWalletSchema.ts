import * as yup from 'yup';
import Formfields from '../formFields.json';

export const RechargeWalletSchema = yup.object().shape({
    amount: yup
        .string()
        .required(Formfields.menual_add_money.amount.errors.required)
        .matches(/^[0-9]+$/, Formfields.menual_add_money.amount.errors.valid)
        .test(
            'min-amount',
            Formfields.menual_add_money.amount.errors.min,
            (value) =>
                !value ||
                Number(value) >=
                    Formfields.menual_add_money.amount.validation.min,
        )
        .test(
            'max-amount',
            Formfields.menual_add_money.amount.errors.max,
            (value) =>
                !value ||
                Number(value) <=
                    Formfields.menual_add_money.amount.validation.max,
        ),
    deposit_mode: yup
        .string()
        .required(Formfields.menual_add_money.deposit_mode.errors.required),
    transaction_id: yup.string().when('deposit_mode', {
        is: 'CHEQUE',
        then: (schema) =>
            schema
                .required(
                    Formfields.menual_add_money.transaction_id.errors
                        .cheque_required,
                )
                .matches(
                    /^[0-9]+$/,
                    Formfields.menual_add_money.transaction_id.errors
                        .cheque_valid,
                )
                .min(
                    Formfields.menual_add_money.transaction_id.validation
                        .cheque_min,
                    Formfields.menual_add_money.transaction_id.errors
                        .cheque_min,
                )
                .max(
                    Formfields.menual_add_money.transaction_id.validation
                        .cheque_max,
                    Formfields.menual_add_money.transaction_id.errors
                        .cheque_max,
                ),

        otherwise: (schema) =>
            schema
                .required(
                    Formfields.menual_add_money.transaction_id.errors.required,
                )
                .min(
                    Formfields.menual_add_money.transaction_id.validation.min,
                    Formfields.menual_add_money.transaction_id.errors.min,
                )
                .max(
                    Formfields.menual_add_money.transaction_id.validation.max,
                    Formfields.menual_add_money.transaction_id.errors.max,
                ),
    }),
    transaction_date: yup
        .object()
        .required(Formfields.menual_add_money.transaction_date.errors.required),
    note: yup
        .string()
        .required(Formfields.menual_add_money.note.errors.required)
        .min(
            Formfields.menual_add_money.note.validation.min,
            Formfields.menual_add_money.note.errors.min,
        )
        .max(
            Formfields.menual_add_money.note.validation.max,
            Formfields.menual_add_money.note.errors.max,
        ),
});

export const DepositSlipSchema = yup.object().shape({
    file: yup
        .object()
        .required(Formfields.menual_deposit_slip.file.errors.required),
});
