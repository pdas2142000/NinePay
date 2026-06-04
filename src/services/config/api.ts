import axios, { InternalAxiosRequestConfig } from 'axios';
import { config } from '../../config/config';

export const API = axios.create({
    baseURL: config.API_URL,
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' },
});
export const API_URL_CONTENT = axios.create({
    baseURL: config.API_CONTENT_URL,
    timeout: 30000,
    headers: { 'Content-Type': 'application/json' },
});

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
 * Request Interceptor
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
