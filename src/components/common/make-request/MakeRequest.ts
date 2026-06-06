import { AxiosError, AxiosRequestConfig } from 'axios';
import { API } from '../../../services/config/api';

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
    try {
        const response = await API.request<TResponse>({
            ...config,
            url: `/${service}${url}`,
            data,
            headers: {
                ...(data instanceof FormData
                    ? {
                          'Content-Type': 'multipart/form-data',
                      }
                    : {}),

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
