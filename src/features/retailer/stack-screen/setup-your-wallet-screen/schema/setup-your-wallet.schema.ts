/**Library */
import * as yup from 'yup';

/**Local Import */
import Formfields from '@core/forms/formFields.json';
import { BankDetailsSchemaFields } from '@comp/bank-verification-form/bankVerification.schema';
import { SetupYourWalletFormValue } from '../model/setupYourWallet.model';

export const SetupYourWalletSchema: yup.ObjectSchema<SetupYourWalletFormValue> =
    yup.object({
        business_name: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.business_name.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,'()/\s-]+$/,
                Formfields.Setup_Wallet.business_name.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.business_name.validation.min,
                Formfields.Setup_Wallet.business_name.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_name.validation.max,
                Formfields.Setup_Wallet.business_name.errors.max,
            ),

        business_address: yup
            .string()
            .trim()
            .required(Formfields.Setup_Wallet.business_address.errors.required)
            .matches(
                /^[a-zA-Z0-9&.,'/()#-\s]+$/,
                Formfields.Setup_Wallet.business_address.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.business_address.validation.min,
                Formfields.Setup_Wallet.business_address.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.business_address.validation.max,
                Formfields.Setup_Wallet.business_address.errors.max,
            ),

        gstin: yup
            .string()
            .trim()
            .nullable()
            .transform((value) => (value === '' ? null : value))
            .when('$isActive', {
                is: true,
                then: (schema) =>
                    schema
                        .required(Formfields.Setup_Wallet.gstin.errors.required)
                        .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][A-Z0-9]{3}$/, {
                            message: Formfields.Setup_Wallet.gstin.errors.valid,
                        })
                        .max(
                            Formfields.Setup_Wallet.gstin.validation.max,
                            Formfields.Setup_Wallet.gstin.errors.max,
                        ),
                otherwise: (schema) => schema.notRequired(),
            }),
        pincode: yup
            .string()
            .required(Formfields.Setup_Wallet.pincode.errors.required)
            .matches(
                new RegExp(/^[1-9]\d{5}$/),
                Formfields.Setup_Wallet.pincode.errors.valid,
            )
            .max(
                Formfields.Setup_Wallet.pincode.validation.max,
                Formfields.Setup_Wallet.pincode.errors,
            ),
        district: yup
            .string()
            .required(Formfields.Setup_Wallet.district.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z0-9\s]+$/),
                Formfields.Setup_Wallet.district.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.district.validation.min,
                Formfields.Setup_Wallet.district.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.district.validation.max,
                Formfields.Setup_Wallet.district.errors.max,
            ),
        state: yup
            .string()
            .required(Formfields.Setup_Wallet.state.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.state.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.state.validation.min,
                Formfields.Setup_Wallet.state.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.state.validation.max,
                Formfields.Setup_Wallet.state.errors.max,
            ),
        city: yup
            .string()
            .required(Formfields.Setup_Wallet.city.errors.required)
            .matches(
                new RegExp(/^[a-zA-Z\s]+$/),
                Formfields.Setup_Wallet.city.errors.valid,
            )
            .min(
                Formfields.Setup_Wallet.city.validation.min,
                Formfields.Setup_Wallet.city.errors.min,
            )
            .max(
                Formfields.Setup_Wallet.city.validation.max,
                Formfields.Setup_Wallet.city.errors.max,
            ),

        trade_license_number: yup
            .string()
            .required(
                Formfields.Setup_Wallet.trade_license_number.errors.required,
            )
            .matches(
                /^[A-Z0-9/-]{6,20}$/,
                Formfields.Setup_Wallet.trade_license_number.errors.valid,
            )
            .min(6, Formfields.Setup_Wallet.trade_license_number.errors.min)
            .max(20, Formfields.Setup_Wallet.trade_license_number.errors.max),
        ...BankDetailsSchemaFields,
    });
