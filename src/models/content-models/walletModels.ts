import { RootStackParamList } from 'src/navigation/navigationService';

export interface Service {
    id: number;
    title: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    size: number;
    screenName?: keyof RootStackParamList;
    param?: {
        [key: string]: any;
    };
    isWIP?: boolean;
}
