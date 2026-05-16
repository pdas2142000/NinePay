export type ChangePasswordFormProps = {
    phoneNumber: string | undefined;
    isFourcedPassword?: boolean;
};

export interface ChangePasswordFormValues {
    password: string;
    confirm_password: string;
}