/** Liabary */
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

/**Screen Types*/
import { AuthStackParamList, ContentStackParamList } from '../navigationTypes';

export type AuthScreenConfig = {
    name: keyof AuthStackParamList;
    component: React.ComponentType<any>;
    options?: NativeStackNavigationOptions;
};

export type MainScreenConfig = {
    name: keyof ContentStackParamList;
    component: React.ComponentType<any>;
    options?: NativeStackNavigationOptions;
};
