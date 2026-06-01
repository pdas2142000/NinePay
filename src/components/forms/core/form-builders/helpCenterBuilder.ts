import { Control } from 'react-hook-form';
import CategoryIcon from '@svgs/category.svg';
import { Role } from '../../../../views/auth/register-sccreen/helper';
import {
    HelpCenterBuilderItem,
    IssueDetailsFormValues,
} from '../../../../models/content-models/help-center/helpCenter.model';

export const HelpCenterBuilder = (
    control: Control<IssueDetailsFormValues>,
): HelpCenterBuilderItem[] => {
    return [
        {
            name: 'category',
            parent: 'Help_Center',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: CategoryIcon,
            size: 17,
            options: Role,
        },
        {
            name: 'sub_category',
            parent: 'Help_Center',
            type: 'dropdown',
            label: true,
            placeholder: true,
            control: control,
            Icon: CategoryIcon,
            size: 1,
            options: Role,
        },
        {
            name: 'description',
            parent: 'Help_Center',
            type: 'textarea',
            label: true,
            placeholder: true,
            control: control,
            options: [],
        },
    ];
};
