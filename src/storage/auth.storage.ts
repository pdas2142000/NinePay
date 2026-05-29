import * as Keychain from 'react-native-keychain';

const AUTH_KEY = 'AUTH_DATA';

export const SetAuthUser = async (token: string, user: any) => {
    try {
        await Keychain.setGenericPassword(
            AUTH_KEY,
            JSON.stringify({
                token,
                user,
            }),
        );
    } catch (error) {
        console.log('SetAuthUser Error', error);
    }
};

export const GetAuthUser = async () => {
    try {
        const credentials = await Keychain.getGenericPassword();

        if (credentials) {
            return JSON.parse(credentials.password);
        }

        return null;
    } catch (error) {
        console.log('GetAuthUser Error', error);
        return null;
    }
};

export const RemoveAuthUser = async () => {
    try {
        await Keychain.resetGenericPassword();
    } catch (error) {
        console.log('RemoveAuthUser Error', error);
    }
};
