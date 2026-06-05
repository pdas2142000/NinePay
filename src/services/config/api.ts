import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { config } from '../../config/config';
import {
    GetAuthUser,
    RemoveAuthUser,
    SetAuthUser,
} from '../../storage/auth.storage';

export const API = axios.create({
    baseURL: config.API_URL,
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' },
});
// export const API_URL_CONTENT = axios.create({
//     baseURL: config.API_CONTENT_URL,
//     timeout: 30000,
//     headers: { 'Content-Type': 'application/json' },
// });

export const locationApi = axios.create({
    baseURL: config?.LOCATION_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Store token
 */
let accessToken: string | null = null;

/**
 * Set token function
 */
export const setApiToken = (token: string | null) => {
    accessToken = token;
};

/**
 * REQUEST INTERCEPTOR
 * Add Bearer access token automatically to every API request
 */
API.interceptors.request.use(
    async (
        request: InternalAxiosRequestConfig,
    ): Promise<InternalAxiosRequestConfig> => {
        /**
         * Add Authorization Header
         */
        if (accessToken) {
            request.headers.Authorization = `Bearer ${accessToken}`;
        }
        return request;
    },
    async (error) => {
        return Promise.reject(error);
    },
);

/**
 * RESPONSE INTERCEPTOR
 * - Detect expired access token (401 + TOKEN_EXPIRED)
 * - Call refresh token API
 * - Update accessToken + idToken in storage
 * - Retry original request with new token
 */
API.interceptors.response.use(
    (response) => response,

    async (error: AxiosError<any>) => {
        const originalRequest: any = error.config;

        const isTokenExpired =
            error.response?.status === 401 &&
            error.response?.data?.code === 'TOKEN_EXPIRED';

        if (isTokenExpired && !originalRequest?._retry) {
            originalRequest._retry = true;
            try {
                /**
                 * Get stored auth
                 */
                const auth = await GetAuthUser();

                if (!auth?.user?.refreshToken) {
                    throw new Error('Refresh token missing');
                }

                /**
                 * Refresh API
                 */
                const refreshResponse = await axios.post(
                    `${config.API_URL}onboard/api/v1/auth/refresh-token`,
                    {
                        refreshToken: auth.user.refreshToken,
                    },
                );
                const { accessToken: newAccessToken, idToken: newIdToken } =
                    refreshResponse.data;

                /**
                 * Update memory token
                 */
                setApiToken(newAccessToken);

                /**
                 * Update storage
                 */
                await SetAuthUser(newAccessToken, {
                    ...auth.user,
                    accessToken: newAccessToken,
                    idToken: newIdToken,
                });

                console.log('Token updated:', newAccessToken);

                /**
                 * Retry request
                 */
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                return API(originalRequest);
            } catch (refreshError) {
                setApiToken(null);
                await RemoveAuthUser();
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    },
);
