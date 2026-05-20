/** Liabary */
import { NativeStackNavigationOptions } from '@react-navigation/native-stack';

/**Screen Types*/
import {
    AuthStackParamList,
    BottomTabParamList,
    ContentStackParamList,
} from '../navigationTypes';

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

export type BottomScreenType = {
    name: keyof BottomTabParamList;
    component: React.ComponentType<any>;
    label: string;
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    ActiveIcon?: React.FC<React.SVGProps<SVGSVGElement>>;
    size: number;
};
