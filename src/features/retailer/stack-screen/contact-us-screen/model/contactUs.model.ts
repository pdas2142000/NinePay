export interface ContactOptionType {
    type: string;
    title: string;
    value: string;
    action: string;
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    size: number;
}

export interface listItemDataProps {
    data?: ContactOptionType;
}
