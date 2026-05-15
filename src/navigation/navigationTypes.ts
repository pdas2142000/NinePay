import {
    createNativeStackNavigator,
    NativeStackNavigationProp,
} from '@react-navigation/native-stack';

// -----------------------------
// Stack Param List & Navigation
// -----------------------------

export type AuthStackParamList = {
    LoginScreen: undefined;
    WelcomeScreen: undefined;
    RegisterScreen: undefined;
    ForgotScreen: undefined;
    ThankYouScreen: undefined;
    ChangePasswordScreen: undefined;
    SetNewPasswordScreen: undefined;
};
export type ContentStackParamList = {
    HomeScreen: undefined;
};

export const Stack = createNativeStackNavigator<AuthStackParamList>();
export const MainStackNav = createNativeStackNavigator<ContentStackParamList>();

// Stack Navigation Helper
export type StackNavigation<Screen extends keyof AuthStackParamList> =
    NativeStackNavigationProp<AuthStackParamList, Screen>;
