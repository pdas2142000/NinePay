/**Hooks */
import { useScrollHandler } from '@hooks';

/**Libraries */
import { RouteProp, useRoute } from '@react-navigation/native';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';

/**Types */
import type { ContentStackParamList } from '@navigation/navigationTypes';

/**Context */
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import { useCurrentBillerMetadata } from '../api/bbpsFinalForm.query';
import type { BbpsDynamicFormValues } from '../model/bbpsFinalForm.model';

type BbpsFinalFormRoute = RouteProp<
    ContentStackParamList,
    'BbpsFinalFormScreen'
>;

const useBbpsFinalFormViewModel = () => {
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { biller, displayName } = useRoute<BbpsFinalFormRoute>().params;
    const { userId } = useAuth();
    const {
        data: billerMetadata,
        isLoading,
        isError,
    } = useCurrentBillerMetadata(userId, biller.id);
    const { control, handleSubmit } = useForm<BbpsDynamicFormValues>({
        mode: 'onChange',
        defaultValues: {},
    });

    const inputParams = useMemo(() => {
        const metadataBiller =
            billerMetadata?.jsonData.biller?.find(
                (item) => item.billerId === biller.providerBillerId,
            ) ?? billerMetadata?.jsonData.biller?.[0];

        return (metadataBiller?.billerInputParams?.paramsList ?? []).filter(
            (param) =>
                param.visibility === true ||
                String(param.visibility).toLowerCase() === 'true',
        );
    }, [biller.providerBillerId, billerMetadata]);

    const onSubmit = handleSubmit((data) => {
        console.log('data', data);
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        displayName,
        billerMetadata,
        inputParams,
        control,
        isLoading,
        isError,
        onSubmit,
    };
};

export default useBbpsFinalFormViewModel;
