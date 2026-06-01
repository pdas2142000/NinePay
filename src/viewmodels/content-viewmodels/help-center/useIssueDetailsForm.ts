import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { HelpCenterSchema } from '../../../components/forms/core/form-schemas';
import { IssueDetailsFormValues } from '../../../models/content-models/help-center/helpCenter.model';
import { HelpCenterSubCategoryOptions } from '../../../views/content/stack-screen/help-center/helper';

const useIssueDetailsForm = () => {
    const { control, handleSubmit, watch } = useForm<IssueDetailsFormValues>({
        resolver: yupResolver(HelpCenterSchema), // form validation
        mode: 'onChange', // form validation
    });

    const selectedCategory = watch('category');

    const subCategoryOptions =
        HelpCenterSubCategoryOptions.find(
            (item) => item.id === selectedCategory,
        )?.subCategories || [];

    const onSubmit = (data: IssueDetailsFormValues) => {
        console.log(data);
    };
    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        subCategoryOptions,
    };
};

export default useIssueDetailsForm;
