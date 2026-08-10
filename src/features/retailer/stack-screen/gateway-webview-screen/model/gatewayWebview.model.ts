import { RouteProp } from '@react-navigation/native';

type GatewayWebviewRouteParams = {
    GatewayWebview: {
        paymentHtml: string;
    };
};

export type GatewayWebviewRouteProp = RouteProp<
    GatewayWebviewRouteParams,
    'GatewayWebview'
>;
