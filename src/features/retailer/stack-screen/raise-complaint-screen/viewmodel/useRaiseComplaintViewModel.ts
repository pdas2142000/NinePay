/**Library */
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { RouteProp, useRoute } from '@react-navigation/native';

/**Hooks */
import { useScrollHandler } from '@hooks';

/**Context */
import { useToast } from '@store/toast/toast.selector';
import { useAuth } from '@store/auth-session/authSession.selector';

/**Local Imports */
import type { RaiseComplaintFormValues } from '../model/raiseComplaint.model';
import { RaiseComplaintSchema } from '../schema/raiseComplaint.schema';
import { useRegisterComplaintMutation } from '../api/raiseComplaint.query';

/**Navigation */
import { navigate } from '@navigation/navigationService';
import type { ContentStackParamList } from '@navigation/navigationTypes';

type RaiseComplaintRoute = RouteProp<
    ContentStackParamList,
    'RaiseComplaintScreen'
>;

const useRaiseComplaintViewModel = () => {
    const referenceId = useRoute<RaiseComplaintRoute>().params?.referenceId;
    const { scrollY, onScroll, scrollRef } = useScrollHandler();
    const { showToast } = useToast();
    const { userId } = useAuth();

    const {
        mutate: registerComplaint,
        isPending,
        data: complaintResponse,
    } = useRegisterComplaintMutation();

    const { control, handleSubmit } = useForm<RaiseComplaintFormValues>({
        resolver: yupResolver(RaiseComplaintSchema),
        mode: 'onChange',
        defaultValues: {
            complaint_type: 'Transaction',
            transaction_ref_id: referenceId ?? '',
            complaint_disposition: '',
            complaint_description: '',
        },
    });

    const onSubmit = handleSubmit((data) => {
        if (!userId) {
            showToast(
                'error',
                'User session is unavailable. Please log in again.',
            );
            return;
        }

        registerComplaint(
            {
                userId,
                payload: {
                    complaintType: data.complaint_type,
                    txnRefId: data.transaction_ref_id.trim(),
                    complaintDesc: data.complaint_description.trim(),
                    complaintDisposition: data.complaint_disposition,
                },
            },
            {
                onSuccess: (response) => {
                    navigate('ThankYouScreen', {
                        title: 'Complaint Registered',
                        subtext: `Your complaint has been registered successfully. Your request ID is "${response.requestId}". Please keep it for future reference.`,
                        buttonName: 'Track Status',
                        onNavigate: () =>
                            navigate('TrackDetailsScreen', {
                                id: response.complaintId,
                                ref: response.requestId,
                                type: 'COMPLAINT',
                                backToProfile: true,
                            }),
                    });
                },
                onError: (error: any) => {
                    showToast( 
                        'error',
                        error?.message || 'Unable to register complaint.',
                    );
                    navigate('ThankYouScreen', {
                        title: 'Complaint Registered',
                        subtext: `Your complaint has been registered successfully. Your request ID is "${
                            error?.requestId ?? ''
                        }". Please keep it for future reference.`,
                        buttonName: 'Track Status',
                        onNavigate: () => navigate('HomeScreen'),
                    });
                },
            },
        );
    });

    return {
        scrollY,
        onScroll,
        scrollRef,
        control,
        onSubmit,
        isPending,
        complaintResponse,
    };
};

export default useRaiseComplaintViewModel;
