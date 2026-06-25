import { AxiosError, AxiosRequestConfig } from 'axios';
import { API } from '../../../services/config/api';
import { getBaseUrl } from '../../../services/config/serviceUrl';

type ApiService = 'onboard' | 'wallet';

type RequestConfig<TRequest = unknown> = AxiosRequestConfig<TRequest> & {
    service: ApiService;
};

export const makeRequest = async <TResponse = unknown, TRequest = unknown>({
    service,
    url,
    headers,
    data,
    ...config
}: RequestConfig<TRequest>): Promise<TResponse> => {
    const baseURL = getBaseUrl(service);

    try {
        // console.log('FULL URL →', `${baseURL}${url}`);
        const response = await API.request<TResponse>({
            ...config,
            baseURL,
            url,
            data,
            headers: {
                'Content-Type':
                    data instanceof FormData
                        ? 'multipart/form-data'
                        : 'application/json',
                ...headers,
            },
        });

        return response.data;
    } catch (error) {
        const err = error as AxiosError<any>;
        if (err.response?.data) {
            throw err.response.data;
        }
        if (err.code === 'ECONNABORTED') {
            throw {
                message: 'Request timeout. Please try again.',
            };
        }
        throw {
            message: 'Network Error',
        };
    }
};
