/**Library */
import { RouteProp } from '@react-navigation/native';

type GatewayWebviewRouteParams = {
    GatewayWebview: {
        paymentHtml?: string;
        checkoutUrl?: string;
        orderId?: string;
    };
};

export type GatewayWebviewRouteProp = RouteProp<
    GatewayWebviewRouteParams,
    'GatewayWebview'
>;
