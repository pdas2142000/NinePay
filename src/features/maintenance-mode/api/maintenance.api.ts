import { makeRequest } from '@core/network/makeRequest';
import {
    OnboardMaintenanceSettings,
    WalletMaintenanceSettings,
} from '../model/maintenance.model';

export const getOnboardMaintenanceSettings = () =>
    makeRequest<OnboardMaintenanceSettings>({
        service: 'onboard',
        method: 'get',
        url: '/api/v1/public/users/onboard/maintenance-settings',
    });

export const getWalletMaintenanceSettings = () =>
    makeRequest<WalletMaintenanceSettings>({
        service: 'wallet',
        method: 'get',
        url: '/api/v1/public/users/wallet/maintenance-settings',
    });
