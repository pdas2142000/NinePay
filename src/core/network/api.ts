import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { config } from '@core/config/config';
import { getBaseUrl } from '@core/network/serviceUrl';
import {
    GetAuthUser,
    RemoveAuthUser,
    SetAuthUser,
} from '@core/storage/auth.storage';

export const API = axios.create({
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
let refreshPromise: Promise<string> | null = null;
let clearSessionPromise: Promise<void> | null = null;
let authSessionVersion = 0;

type AuthUser = Record<string, unknown> & {
    accessToken?: string;
    idToken?: string;
    refreshToken?: string;
};

type AuthLifecycleHandlers = {
    onTokensRefreshed?: (token: string, user: AuthUser) => void | Promise<void>;
    onSessionExpired?: () => void | Promise<void>;
};

type RetryableRequestConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
};

let authLifecycleHandlers: AuthLifecycleHandlers = {};

/** Keeps the network layer independent from Zustand while synchronizing auth state. */
export const configureApiAuthLifecycle = (handlers: AuthLifecycleHandlers) => {
    authLifecycleHandlers = handlers;
};

/**
 * Set token function
 */
export const setApiToken = (token: string | null) => {
    authSessionVersion += 1;
    accessToken = token;
    if (token) clearSessionPromise = null;
};

const readRefreshPayload = (data: any) => data?.data ?? data;

const requestNewAccessToken = async (): Promise<string> => {
    const refreshSessionVersion = authSessionVersion;
    const auth = await GetAuthUser();
    const currentUser = auth?.user as AuthUser | undefined;
    const currentRefreshToken = currentUser?.refreshToken;

    if (!currentRefreshToken) {
        throw new Error('Refresh token missing');
    }

    const refreshResponse = await axios.post(
        `${getBaseUrl('onboard')}/api/v1/auth/refresh-token`,
        { refreshToken: currentRefreshToken },
        {
            timeout: 30000,
            headers: { 'Content-Type': 'application/json' },
        },
    );
    const payload = readRefreshPayload(refreshResponse.data);
    const newAccessToken = payload?.accessToken ?? payload?.access_token;
    const newIdToken = payload?.idToken ?? payload?.id_token;
    const newRefreshToken = payload?.refreshToken ?? payload?.refresh_token;

    if (!newAccessToken || typeof newAccessToken !== 'string') {
        throw new Error('Access token missing in refresh response');
    }

    if (refreshSessionVersion !== authSessionVersion) {
        throw new Error('Auth session changed while refreshing token');
    }

    const updatedUser: AuthUser = {
        ...currentUser,
        accessToken: newAccessToken,
        idToken: newIdToken ?? currentUser.idToken,
        refreshToken: newRefreshToken ?? currentRefreshToken,
    };

    setApiToken(newAccessToken);
    await SetAuthUser(newAccessToken, updatedUser);
    await authLifecycleHandlers.onTokensRefreshed?.(
        newAccessToken,
        updatedUser,
    );

    return newAccessToken;
};

/** Allows every failed request to wait for the same refresh operation. */
const getRefreshedAccessToken = () => {
    if (!refreshPromise) {
        refreshPromise = requestNewAccessToken().finally(() => {
            refreshPromise = null;
        });
    }

    return refreshPromise;
};

/** Clears persisted and in-memory auth exactly once for concurrent failures. */
const clearExpiredSession = () => {
    if (!clearSessionPromise) {
        clearSessionPromise = (async () => {
            setApiToken(null);
            await RemoveAuthUser();
            await authLifecycleHandlers.onSessionExpired?.();
        })();
    }

    return clearSessionPromise;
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
 * - Detect authenticated 401 responses
 * - Refresh once while concurrent requests wait
 * - Synchronize tokens across Axios, Keychain, and Zustand
 * - Retry each original request once with the current token
 * - Clear the complete session when refresh or retry fails
 */
API.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const originalRequest = error.config as
            | RetryableRequestConfig
            | undefined;
        const isUnauthorized = error.response?.status === 401;

        if (
            isUnauthorized &&
            accessToken &&
            originalRequest &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                const requestAuthorization = originalRequest.headers
                    ?.Authorization as string | undefined;
                const currentAuthorization = `Bearer ${accessToken}`;

                /** A newer token already exists, so retry without refreshing again. */
                if (requestAuthorization !== currentAuthorization) {
                    originalRequest.headers.Authorization =
                        currentAuthorization;
                    return API(originalRequest);
                }

                const newAccessToken = await getRefreshedAccessToken();
                originalRequest.headers = originalRequest.headers ?? {};
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return API(originalRequest);
            } catch (refreshError) {
                await clearExpiredSession();
                return Promise.reject(refreshError);
            }
        }

        if (isUnauthorized && originalRequest?._retry) {
            await clearExpiredSession();
        }

        return Promise.reject(error);
    },
);
