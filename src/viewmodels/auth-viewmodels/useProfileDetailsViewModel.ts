/**React Imports */
import { useCallback, useEffect } from 'react';
import { BackHandler } from 'react-native';

/**Local Import */
import { handleApiError } from '../../utils/handleApiError';
import { ProfileDetailsSchema } from '../../components/forms/core';
import { useUserProfile } from '../../context/user-profile-context/UserProfileContext';
import { useToast } from '../../context/toast-context/ToastContext';
import {
    ProfileDetailsFormValues,
    ProfileDetailsProps,
} from '../../models/auth-models/profileDetails.model';

/**Liabary */
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    useLocation,
    useRegisterUserPersonalDetails,
} from '../../services/auth/auth.query';
import { replace } from '../../navigation/navigationService';

/**Main Export */
const useProfileDetailsViewModel = ({
    nextStep,
    setStep,
}: ProfileDetailsProps) => {
    const { showToast } = useToast();
    const { setUser, user, clearUser } = useUserProfile();

    /**
     * Form Hook
     */
    const { control, handleSubmit, setValue, watch, clearErrors, trigger } =
        useForm<ProfileDetailsFormValues>({
            resolver: yupResolver(ProfileDetailsSchema),
            mode: 'onChange',
        });

    /**
     * Watchers
     */
    const pincode = watch('pincode') || '';

    /**
     * APIs
     */
    const { mutate, isPending } = useRegisterUserPersonalDetails();
    const { data: locationData, isLoading } = useLocation(pincode);

    /**
     * Derived Data
     */
    const district = locationData?.[0]?.PostOffice?.[0]?.District || user?.city;
    const state = locationData?.[0]?.PostOffice?.[0]?.State || user?.state;

    /**
     * Submit Handler
     */
    const onSubmit = (data: ProfileDetailsFormValues) => {
        const payload: any = {
            role: data.role,
            onboardedBy: null,
            fullName: data.confirm_fullname,
            email: data.confirm_email,
            phone: data.phone,
            panNumber: data.pan_number,
            aadhaarNumber: data.aadhaar_number,
            gstin: data.gstin || null,
            state: data.state,
            city: data.district,
            pincode: data.pincode,
            fullAddress: data.full_address,
        };

        mutate(payload, {
            onSuccess: (res) => {
                if (res?.registrationStatus === 'DETAILS_SUBMITTED') {
                    showToast('success', 'Details submitted successfully');
                    setUser(res);
                    nextStep();
                }

                if (res?.registrationStatus === 'DOCUMENTS_UPLOADED') {
                    showToast('success', 'Documents already uploaded');
                    setStep(3);
                    setUser(res);
                }
            },

            onError: (error) => {
                handleApiError(error, showToast);
            },
        });
    };

    /**
     * Navigation
     */
    const onNavigationScreen = useCallback(() => {
        replace('LoginScreen');
        clearUser();
    }, [clearUser]);

    /**
     * Hardware Back Handler
     */
    useEffect(() => {
        const backAction = () => {
            clearUser();
            return false;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );
        return () => backHandler.remove();
    }, [clearUser]);

    /**
     * Prefill Form Data
     */
    useEffect(() => {
        if (!user) return;

        if (user?.pincode) {
            setValue('pincode', user.pincode);
        }
        setValue('fullname', user?.fullName || '');
        setValue('email', user?.email || '');
        setValue('phone', user?.phone || '');
        setValue('role', user?.role || '');
        setValue('full_address', user?.fullAddress || '');
        setValue('pan_number', user?.panNumber || '');
        setValue('aadhaar_number', user?.adharNumber || '');
    }, [user, setValue]);

    /**
     * Auto Fill District & State From Pincode
     */
    useEffect(() => {
        if (district) {
            setValue('district', district, {
                shouldValidate: true,
                shouldDirty: true,
            });

            clearErrors('district');
            trigger('district');
        }

        if (state) {
            setValue('state', state, {
                shouldValidate: true,
                shouldDirty: true,
            });

            clearErrors('state');
            trigger('state');
        }
    }, [district, state, setValue, clearErrors, trigger]);

    return {
        control,
        isLoading,
        isPending,
        handleSubmit,
        onSubmit,
        onNavigationScreen,
    };
};

export default useProfileDetailsViewModel;
