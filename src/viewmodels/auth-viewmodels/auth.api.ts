import { locationApi } from '../../services/locationApi';

export const getLocationByPincode = async (pincode: string) => {
    const response = await locationApi.get(`/${pincode}`);
    return response.data;
};
