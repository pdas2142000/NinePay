import { API, locationApi } from '../../services/appliactionService';
import { RegisterFormValues } from '../../views/auth/types/AuthFormTypes';

export const getLocationByPincode = async (pincode: string) => {
    const response = await locationApi.get(`/${pincode}`);
    return response.data;
};

export const registerUserPersonalDetails = async (data: RegisterFormValues) => {
    const response = await API.post('/api/v1/users', data);
    return response.data;
};
