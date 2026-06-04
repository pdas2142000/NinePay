/** Liabary*/
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Local Import */
import { HelpCenterSchema } from '../../../components/forms/core/form-schemas';
import {
    IssueDetailsFormProps,
    IssueDetailsFormValues,
} from '../../../models/content-models/help-center/helpCenter.model';
import { HelpCenterSubCategoryOptions } from '../../../views/content/stack-screen/help-center-screen/helper';

/** Main Export */
const useIssueDetailsForm = ({
    setIsAttachmentShow,
}: IssueDetailsFormProps) => {
    /**
     * form control and validation using react-hook-form and yup
     */
    const { control, handleSubmit, watch } = useForm<IssueDetailsFormValues>({
        resolver: yupResolver(HelpCenterSchema), // form validation
        mode: 'onChange', // form validation
    });

    /**
     * Watch category
     */
    const selectedCategory = watch('category');

    /**
     * Watch sub-category options based on selected category
     */
    const subCategoryOptions =
        HelpCenterSubCategoryOptions.find(
            (item) => item.id === selectedCategory,
        )?.subCategories || [];

    /**
     * Handle form submission
     * @param data
     */
    const onSubmit = (data: IssueDetailsFormValues) => {
        console.log(data);
        setIsAttachmentShow(true);
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        subCategoryOptions,
    };
};

export default useIssueDetailsForm;
