/** React */
import { useCallback, useEffect, useRef, useState } from 'react';

/** Libraries */
import { useQueryClient } from '@tanstack/react-query';

/** Store */
import { useBiometric } from '@store/biometric/biometric.selector';
import { useAuthSessionStore } from '@store/auth-session/authSession.store';
import { useWalletStore } from '@store/wallet/wallet.store';

/** Home Screen */
import {
    WalletStatus,
    homeBanner,
} from '@features/retailer/tab-screen/home-screen/api/home.api';
import {
    HOME_DATA_STALE_TIME_MS,
    homeKeys,
} from '@features/retailer/tab-screen/home-screen/api/home.key';

/** Retailer Services */
import { fetchServiceCatalog } from '@features/retailer/shared/api/retailerShared.api';
import {
    SERVICE_CATALOG_STALE_TIME_MS,
    serviceCatalogKeys,
} from '@features/retailer/shared/api/retailerShared.key';

/**
 * The splash stays visible for at least this long so that a fast device does not
 * produce an abrupt flash between the native splash and the first app screen.
 */
const MINIMUM_SPLASH_DURATION_MS = 1000;

/**
 * Network or image failures must never trap the user on the splash screen. This
 * timeout is shared by branding readiness and Home-data preparation so both
 * startup operations have a predictable escape path.
 */
const MAXIMUM_SPLASH_TIMEOUT_MS = 3500;

/**
 * Once the remote splash image has loaded, keep it visible briefly. Without this
 * hold, a successfully loaded image can disappear in the same frame it appears.
 */
const SPLASH_IMAGE_HOLD_MS = 350;

/**
 * Owns the complete startup flow for AppNavigation.
 *
 * Responsibilities:
 * - wait for authentication and biometric stores to hydrate;
 * - decide whether the biometric lock is required;
 * - coordinate the minimum splash duration and splash-image readiness;
 * - prefetch protected Home data only after the session is safe to use;
 * - expose presentation-ready flags so AppNavigation contains no startup logic.
 */
const useAppNavigationViewModel = () => {
    const [isMinimumSplashTimeElapsed, setIsMinimumSplashTimeElapsed] =
        useState(false);
    const [preparedSessionKey, setPreparedSessionKey] = useState<string | null>(
        null,
    );
    const [isSplashContentReady, setIsSplashContentReady] = useState(false);
    const [isSplashContentTimedOut, setIsSplashContentTimedOut] =
        useState(false);

    /** Holds the image-display timer so it can be deduplicated and cleaned up. */
    const splashReadyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
        null,
    );

    const isAuthenticated = useAuthSessionStore((state) =>
        Boolean(state.token),
    );
    const isAuthLoading = useAuthSessionStore((state) => state.isLoading);
    const userId = useAuthSessionStore(
        (state) => state.extractUserData()?.['custom:user_id'] ?? '',
    );
    const { isUnlocked, isBiometricEnabled, isBiometricLoading } =
        useBiometric();
    const queryClient = useQueryClient();

    /** An authenticated user must unlock before any protected request is made. */
    const shouldShowLockScreen =
        isAuthenticated && isBiometricEnabled && !isUnlocked;

    /**
     * The user id prevents cached preparation state leaking between accounts.
     * The fallback supports authenticated tokens that do not contain a user id.
     */
    const currentSessionKey = isAuthenticated
        ? userId || 'authenticated-user'
        : null;
    const isHomeDataReady =
        !isAuthenticated || preparedSessionKey === currentSessionKey;

    /** Called by SplashScreen after its remote branding has loaded or failed. */
    const handleSplashContentReady = useCallback(() => {
        if (splashReadyTimerRef.current || isSplashContentReady) return;

        splashReadyTimerRef.current = setTimeout(() => {
            setIsSplashContentReady(true);
        }, SPLASH_IMAGE_HOLD_MS);
    }, [isSplashContentReady]);

    /** Enforce the minimum visual duration independently of network readiness. */
    useEffect(() => {
        const timer = setTimeout(
            () => setIsMinimumSplashTimeElapsed(true),
            MINIMUM_SPLASH_DURATION_MS,
        );

        return () => clearTimeout(timer);
    }, []);

    /** Allow navigation to continue if remote splash branding never responds. */
    useEffect(() => {
        const timeout = setTimeout(
            () => setIsSplashContentTimedOut(true),
            MAXIMUM_SPLASH_TIMEOUT_MS,
        );

        return () => {
            clearTimeout(timeout);
            if (splashReadyTimerRef.current) {
                clearTimeout(splashReadyTimerRef.current);
            }
        };
    }, []);

    /**
     * Warm the React Query cache while the splash is visible. Home then consumes
     * the same query keys and can render cached data without duplicate requests.
     */
    useEffect(() => {
        if (isAuthLoading || isBiometricLoading) return;

        if (!isAuthenticated) {
            setPreparedSessionKey(null);
            return;
        }

        // Protected APIs must not run behind the biometric lock.
        if (shouldShowLockScreen || !currentSessionKey) return;

        // Token refreshes do not repeat work already completed for this account.
        if (preparedSessionKey === currentSessionKey) return;

        let isMounted = true;
        const prefetchedQueryKeys = [
            homeKeys.banners(),
            ...(userId
                ? [
                      homeKeys.walletStatus(userId),
                      serviceCatalogKeys.list(userId),
                  ]
                : []),
        ];

        /** Cancel only the exact startup queries owned by this effect. */
        const cancelPrefetches = () =>
            Promise.all(
                prefetchedQueryKeys.map((queryKey) =>
                    queryClient.cancelQueries({ queryKey, exact: true }),
                ),
            );

        /** Ignore late async completion after unmount or dependency changes. */
        const finishPreparingSession = () => {
            if (isMounted) setPreparedSessionKey(currentSessionKey);
        };

        // A slow API is cancelled after the startup deadline so navigation continues.
        const timeoutTimer = setTimeout(() => {
            cancelPrefetches().then(
                finishPreparingSession,
                finishPreparingSession,
            );
        }, MAXIMUM_SPLASH_TIMEOUT_MS);

        const prefetchHomeData = async () => {
            try {
                const prefetchPromises: Promise<unknown>[] = [];

                if (userId) {
                    prefetchPromises.push(
                        queryClient.prefetchQuery({
                            queryKey: homeKeys.walletStatus(userId),
                            queryFn: async ({ signal }) => {
                                const data = await WalletStatus(userId, signal);
                                if (data) {
                                    useWalletStore
                                        .getState()
                                        .setWalletDetails(data);
                                }
                                return data;
                            },
                            staleTime: HOME_DATA_STALE_TIME_MS,
                        }),
                        queryClient.prefetchQuery({
                            queryKey: serviceCatalogKeys.list(userId),
                            queryFn: ({ signal }) =>
                                fetchServiceCatalog(userId, signal),
                            staleTime: SERVICE_CATALOG_STALE_TIME_MS,
                        }),
                    );
                }

                prefetchPromises.push(
                    queryClient.prefetchQuery({
                        queryKey: homeKeys.banners(),
                        queryFn: ({ signal }) => homeBanner(signal),
                        staleTime: HOME_DATA_STALE_TIME_MS,
                    }),
                );

                // One failed endpoint must not prevent other Home data from caching.
                await Promise.allSettled(prefetchPromises);
            } catch {
                // Startup failures are handled by Home queries after navigation.
            } finally {
                clearTimeout(timeoutTimer);
                finishPreparingSession();
            }
        };

        prefetchHomeData();

        return () => {
            isMounted = false;
            clearTimeout(timeoutTimer);
            cancelPrefetches().catch(() => undefined);
        };
    }, [
        currentSessionKey,
        isAuthenticated,
        isAuthLoading,
        isBiometricLoading,
        preparedSessionKey,
        queryClient,
        shouldShowLockScreen,
        userId,
    ]);

    /** Splash closes only when stores, branding, timing, and required data agree. */
    const shouldShowSplash =
        isAuthLoading ||
        isBiometricLoading ||
        !isMinimumSplashTimeElapsed ||
        (!isSplashContentReady && !isSplashContentTimedOut) ||
        (!shouldShowLockScreen && !isHomeDataReady);

    return {
        handleSplashContentReady,
        isAuthenticated,
        shouldShowLockScreen,
        shouldShowSplash,
    };
};

export default useAppNavigationViewModel;
