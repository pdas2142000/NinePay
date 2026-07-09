/**Liabary */
import * as yup from 'yup';

/**Local Import */
import Formfields from '../../../components/forms/core/formFields.json';
import { ProfileDetailsFormValues } from './model/register.model';

/**Main export */
export const ProfileDetailsSchema: yup.ObjectSchema<ProfileDetailsFormValues> =
    yup.object({
        role: yup.string().required(Formfields.Register.role.errors.required),
    });
