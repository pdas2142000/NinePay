/**Liabary */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

/**Hook */
import useScrollHandler from '@hooks/useScrollHandler';

/**Local Import */
import { ProfileDetailsSchema } from '../RegisterSchema';
import {
    useAuthScreen,
    useAuthActions,
} from '../../../../store/auth/auth.selector';

/**Main export */
const useRegistrationViewModel = () => {
    const { onScroll, scrollRef, scrollY } = useScrollHandler();
    const { header, subHeader, step } = useAuthScreen();
    const { setVerificationStep } = useAuthActions();

    /**
     * Form Hook
     */
    const { control, handleSubmit } = useForm<{ role: string }>({
        resolver: yupResolver(ProfileDetailsSchema),
        mode: 'onChange',
    });

    const onSubmit = handleSubmit((data) => {
        console.log('data', data);
        if (step === 'SET_ROLE') {
            setVerificationStep('role', data.role);
        }
    });

    return {
        onScroll,
        scrollRef,
        scrollY,
        control,
        onSubmit,
        header,
        subHeader,
        step,
    };
};
export default useRegistrationViewModel;
