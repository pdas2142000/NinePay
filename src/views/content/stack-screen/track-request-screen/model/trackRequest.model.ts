import { ComponentType } from 'react';

export interface ServiceRequestType {
    id: number;
    title: string;
    subText: string;
    Icon: ComponentType<any>;
    action: () => void;
}

export interface listItemDataProps {
    title: string;
    subText: string;
}