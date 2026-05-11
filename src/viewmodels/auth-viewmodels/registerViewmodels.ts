import { useQuery } from '@tanstack/react-query';
import { getLocationByPincode } from './auth.api';

export const useLocation = (pincode: string) => {
    return useQuery({
        queryKey: ['location', pincode],
        queryFn: () => getLocationByPincode(pincode),
        enabled: pincode?.length === 6,
    });
};
