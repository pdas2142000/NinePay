/**Library */
import * as yup from 'yup';

/**Local Import */
import Formfields from '@core/forms/formFields.json';

export const HelpCenterSchema = yup.object().shape({
    category: yup
        .string()
        .required(Formfields.Help_Center.category.errors.required),
    sub_category: yup
        .string()
        .required(Formfields.Help_Center.sub_category.errors.required),
    description: yup
        .string()
        .required(Formfields.Help_Center.description.errors.required)
        .min(
            Formfields.Help_Center.description.validation.min,
            Formfields.Help_Center.description.errors.min,
        )
        .max(
            Formfields.Help_Center.description.validation.max,
            Formfields.Help_Center.description.errors.max,
        ),
});
