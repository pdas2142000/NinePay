import Geolocation from 'react-native-geolocation-service';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';
import { Platform } from 'react-native';

export interface LocationData {
    latitude: number;
    longitude: number;
}

export const requestLocationPermission = async (): Promise<boolean> => {
    try {
        const permission =
            Platform.OS === 'android'
                ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
                : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

        const result = await check(permission);

        if (result === RESULTS.GRANTED) {
            return true;
        }

        const requestResult = await request(permission);

        return requestResult === RESULTS.GRANTED;
    } catch (error) {
        console.log('Permission Error:', error);
        return false;
    }
};

export const getCurrentLocation = async (): Promise<LocationData | null> => {
    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            (error) => {
                console.log('Location Error:', error);
                reject(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 10000,
            },
        );
    });
};

export const getCurrentAddress = async (
    latitude: number,
    longitude: number,
): Promise<string> => {
    const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
        {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                'User-Agent': 'MyReactNativeApp/1.0',
            },
        },
    );

    if (!response.ok) {
        throw new Error(`Unable to fetch address: ${response.status}`);
    }

    const data = await response.json();
    return data?.display_name || '';
};
