/**Library */
import { Control } from 'react-hook-form';

/**Local Import */
import {
    DropdownItem,
    HelpCenterAttachmentBuilderItem,
    HelpCenterBuilderItem,
    IssueDetailsFormValues,
} from '../model/helpCenter.model';
import { HelpCenterCategoryOptions } from '../helper/help-center.helper';

/**Icons */
import CategoryIcon from '@svgs/category.svg';
import PhotoIcon from '@svgs/help-center/photo.svg';
import VideoIcon from '@svgs/help-center/video.svg';
import MicIcon from '@svgs/help-center/mic.svg';
import UploadIcon from '@svgs/upload.svg';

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

export const HelpCenterAttachmentBuilder = (
    control: Control<any>,
): HelpCenterAttachmentBuilderItem[] => {
    return [
        {
            name: 'image',
            parent: 'help_center_attachments',
            type: 'file',
            label: true,
            placeholder: true,
            control: control,
            Icon: UploadIcon,
            size: 20,
            header: 'Upload Image',
            subHeader: 'Add image to help explain your issue.',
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
            type: 'recording',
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
