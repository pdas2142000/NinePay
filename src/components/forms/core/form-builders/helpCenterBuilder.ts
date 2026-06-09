import { Control } from 'react-hook-form';
import CategoryIcon from '@svgs/category.svg';
import PhotoIcon from '@svgs/help-centre/photo.svg';
import VideoIcon from '@svgs/help-centre/video.svg';
import MicIcon from '@svgs/help-centre/mic.svg';
import UploadIcon from '@svgs/upload.svg';

import {
    DropdownItem,
    HelpCenterAttachementBuilderItem,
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

export const HelpCenterAttachementBuilder = (
    control: Control<any>,
): HelpCenterAttachementBuilderItem[] => {
    return [
        {
            name: 'photo',
            parent: 'help_center_attachments',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            Icon: UploadIcon,
            size: 20,
            header: 'Upload Photos',
            subHeader: 'Add photos to help explain your issue.',
            headerIcon: PhotoIcon,
            headerIconSize: 20,
        },
        {
            name: 'video',
            parent: 'help_center_attachments',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            Icon: UploadIcon,
            size: 20,
            header: 'Upload Videos',
            subHeader: 'Add videos to help explain your issue.',
            headerIcon: VideoIcon,
            headerIconSize: 25,
        },
        {
            name: 'audio',
            parent: 'help_center_attachments',
            type: 'recoding',
            label: true,
            placeholder: true,
            control: control,
            Icon: UploadIcon,
            size: 20,
            header: 'Upload Voice Recording',
            subHeader: 'Add a voice recording about the issue.',
            headerIcon: MicIcon,
            headerIconSize: 20,
        },
    ];
};
