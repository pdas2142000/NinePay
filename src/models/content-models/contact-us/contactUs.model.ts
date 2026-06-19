export interface ContactOptionType {
    type: string;
    title: string;
    value: string;
    action: string;
    Icon: React.ComponentType<SVGElement>;
    size: number;
}

export interface listItemDataProps {
    data?: ContactOptionType;
}
