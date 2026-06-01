import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { HelpCenterSchema } from '../../../components/forms/core/form-schemas';
import { IssueDetailsFormValues } from '../../../models/content-models/help-center/helpCenter.model';

const useIssueDetailsForm = () => {
    const { control, handleSubmit } = useForm<IssueDetailsFormValues>({
        resolver: yupResolver(HelpCenterSchema), // form validation
        mode: 'onChange', // form validation
    });

    const onSubmit = (data: IssueDetailsFormValues) => {
        console.log(data);
    };
    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
    };
};

export default useIssueDetailsForm;
