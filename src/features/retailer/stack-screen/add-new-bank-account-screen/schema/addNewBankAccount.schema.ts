/** Libraries */
import * as yup from 'yup';

/** Local Imports */
import { BankDetailsSchema } from '@comp/bank-verification-form/bankVerification.schema';
import { AddNewBankAccountFormValue } from '../model/addNewBankAccount.model';

/** Bank Account Schema */
export const AddNewBankAccountSchema: yup.ObjectSchema<AddNewBankAccountFormValue> =
    BankDetailsSchema;
