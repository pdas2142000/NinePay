import axios from 'axios';
import { config } from '../../config/config';

export const API = axios.create({
    baseURL: config.API_URL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

export const locationApi = axios.create({
    baseURL: config?.LOCATION_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});
