import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { HelpCenterSchema } from '../../../components/forms/core/form-schemas';
import { IssueDetailsFormValues } from '../../../models/content-models/help-center/helpCenter.model';
import { HelpCenterSubCategoryOptions } from '../../../views/content/stack-screen/help-center/helper';
import { useEffect } from 'react';

export interface IssueDetailsFormProps {
    setIsAttachmentShow: React.Dispatch<React.SetStateAction<boolean>>;
}

const useIssueDetailsForm = ({
    setIsAttachmentShow,
}: IssueDetailsFormProps) => {
    const { control, handleSubmit, watch, setValue } =
        useForm<IssueDetailsFormValues>({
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
        setIsAttachmentShow(true);
    };

    useEffect(() => {
        setValue('sub_category', 'Document Rejected');
        setValue(
            'description',
            'helo sir, my document is rejected please help me to resolve this issue',
        );
        setValue('category', 'kyc');
    }, [setValue]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        subCategoryOptions,
    };
};

export default useIssueDetailsForm;
