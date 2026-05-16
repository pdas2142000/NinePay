import AsyncStorage from '@react-native-async-storage/async-storage';

const REMEMBER_LOGIN = 'REMEMBER_LOGIN';

export interface RememberLoginData {
    userId: string;
    password: string;
    remember: boolean;
}

/**
 * Save remember login data
 */
export const saveRememberLogin = async (data: RememberLoginData) => {
    try {
        await AsyncStorage.setItem(REMEMBER_LOGIN, JSON.stringify(data));
    } catch (error) {
        console.log('saveRememberLogin Error:', error);
    }
};

/**
 * Get remembered login data
 */
export const getRememberLogin = async (): Promise<RememberLoginData | null> => {
    try {
        const data = await AsyncStorage.getItem(REMEMBER_LOGIN);

        if (!data) {
            return null;
        }

        return JSON.parse(data);
    } catch (error) {
        console.log('getRememberLogin Error:', error);
        return null;
    }
};

/**
 * Remove remembered login data
 */
export const removeRememberLogin = async () => {
    try {
        await AsyncStorage.removeItem(REMEMBER_LOGIN);
    } catch (error) {
        console.log('removeRememberLogin Error:', error);
    }
};
