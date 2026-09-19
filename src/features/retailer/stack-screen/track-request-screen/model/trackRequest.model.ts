/**React Imports */
import { ComponentType } from 'react';

export interface ServiceRequestType {
    id: number;
    title: string;
    subText: string;
    Icon: ComponentType<any>;
    action: () => void;
    size: number;
    type?: 'SUPPORT' | 'RECHARGE' | 'WITHDRAWAL' | 'BANK_REQUEST';
}

export interface listItemDataProps {
    title: string;
    subText: string;
}
