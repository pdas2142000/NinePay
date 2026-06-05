import { useForm } from 'react-hook-form';
import useScrollHandler from '../../../hooks/useScrollHandler';
import { yupResolver } from '@hookform/resolvers/yup';
import { RechargeWalletSchema } from '../../../components/forms/core/form-schemas/rechargeWalletSchema';
import { RechargeWalletformValue } from '../../../components/forms/core/form-builders/rechargeWalletBuilder';

const useDepositCashAddToWalletViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { control, handleSubmit } = useForm<RechargeWalletformValue>({
        mode: 'onChange',
        resolver: yupResolver(RechargeWalletSchema) as any,
    });

    const onSubmit = handleSubmit((data) => {
        console.log('object', data);
    });
    return {
        scrollY,
        onScroll,
        scrollRef,
        control,
        onSubmit,
    };
};

export default useDepositCashAddToWalletViewModel;
