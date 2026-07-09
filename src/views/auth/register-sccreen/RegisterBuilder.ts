import {
    RegisterBuilderItem,
    Role,
} from '@screens/auth/register-sccreen/model/register.model';
import RoleIcon from '@svgs/register/role.svg';
import { Control } from 'react-hook-form';

export const RegisterRoleBuilder = (
    control: Control<{ role: string }>,
): RegisterBuilderItem[] => {
    return [
        {
            name: 'role',
            parent: 'Register',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: RoleIcon,
            size: 16,
            options: Role,
        },
    ];
};
