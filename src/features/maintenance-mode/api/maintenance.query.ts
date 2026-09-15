import { useQuery } from '@tanstack/react-query';
import {
    getOnboardMaintenanceSettings,
    getWalletMaintenanceSettings,
} from './maintenance.api';

export const useOnboardMaintenanceSettings = () =>
    useQuery({
        queryKey: ['maintenance-settings', 'onboard'],
        queryFn: getOnboardMaintenanceSettings,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

export const useWalletMaintenanceSettings = (enabled: boolean) =>
    useQuery({
        queryKey: ['maintenance-settings', 'wallet'],
        queryFn: getWalletMaintenanceSettings,
        enabled,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });
