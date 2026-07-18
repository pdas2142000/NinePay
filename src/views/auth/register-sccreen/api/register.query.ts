import { useMutation } from '@tanstack/react-query';
import { RegisterPhoneNumberApi } from './register.service';
import { mobileType } from '../model/register.model';

export const useMobileNumberRegister = () => {
    return useMutation({
        mutationFn: (data: mobileType) => RegisterPhoneNumberApi(data),
    });
};
