import { useMutation, useQuery } from '@tanstack/react-query';
import { getLocationByPincode, registerUserPersonalDetails } from './auth.api';
import { RegisterFormValues } from '../../views/auth/types/AuthFormTypes';

export const useLocation = (pincode: string) => {
    return useQuery({
        queryKey: ['location', pincode],
        queryFn: () => getLocationByPincode(pincode),
        enabled: pincode?.length === 6,
    });
};

export const useRegisterUserPersonalDetails = () => {
    return useMutation({
        mutationFn: (data: RegisterFormValues) =>
            registerUserPersonalDetails(data),
    });
};
