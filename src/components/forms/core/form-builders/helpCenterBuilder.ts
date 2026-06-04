import { Control } from 'react-hook-form';
import CategoryIcon from '@svgs/category.svg';
import {
    DropdownItem,
    HelpCenterBuilderItem,
    IssueDetailsFormValues,
} from '../../../../models/content-models/help-center/helpCenter.model';
import { HelpCenterCategoryOptions } from '../../../../views/content/stack-screen/help-center-screen/helper';

export const HelpCenterBuilder = (
    control: Control<IssueDetailsFormValues>,
    subCategoryOptions: DropdownItem[],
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
            options: HelpCenterCategoryOptions,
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
            options: subCategoryOptions,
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
