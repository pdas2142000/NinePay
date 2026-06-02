import * as yup from 'yup';
import Formfields from '../formFields.json';

const amountField = Formfields.transfer.amount;
const paymentModeField = Formfields.transfer.payment_mode;

export const AddMoneySchema = yup.object().shape({
    amount: yup
        .string()
        .required(amountField.errors.required)
        .matches(/^[0-9]+$/, amountField.errors.valid)
        .test(
            'min-amount',
            amountField.errors.min,
            (value) => !value || Number(value) >= amountField.validation.min,
        )
        .test(
            'max-amount',
            amountField.errors.max,
            (value) => !value || Number(value) <= amountField.validation.max,
        ),

    payment_mode: yup.string().required(paymentModeField.errors.required),
});
