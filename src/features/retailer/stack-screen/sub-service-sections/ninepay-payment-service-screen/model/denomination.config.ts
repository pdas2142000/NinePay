import type React from 'react';

/**Denomination Images */
import FiveHundredNote from '@images/deno_images/five_hundred_rupee.svg';
import TwoHundredNote from '@images/deno_images/two_hundred_rupee.svg';
import OneHundredNote from '@images/deno_images/one_hundred_rupee.svg';
import FiftyNote from '@images/deno_images/fifty_rupees.svg';
import TwentyNote from '@images/deno_images/twenty_rupee.svg';
import TenNote from '@images/deno_images/ten_rupee.svg';
import FiveCoin from '@images/deno_images/five_rupee.svg';
import TwoCoin from '@images/deno_images/two_rupee.svg';
import OneCoin from '@images/deno_images/one_rupee.svg';

export interface DenominationConfig {
    value: number;
    label: string;
    isCoin: boolean;
    Image: React.FC<{ width?: string | number; height?: string | number }>;
}

export const DENOMINATION_CONFIGS: DenominationConfig[] = [
    { value: 500, label: '₹500', isCoin: false, Image: FiveHundredNote },
    { value: 200, label: '₹200', isCoin: false, Image: TwoHundredNote },
    { value: 100, label: '₹100', isCoin: false, Image: OneHundredNote },
    { value: 50, label: '₹50', isCoin: false, Image: FiftyNote },
    { value: 20, label: '₹20', isCoin: false, Image: TwentyNote },
    { value: 10, label: '₹10', isCoin: false, Image: TenNote },
    { value: 5, label: '₹5', isCoin: true, Image: FiveCoin },
    { value: 2, label: '₹2', isCoin: true, Image: TwoCoin },
    { value: 1, label: '₹1', isCoin: true, Image: OneCoin },
];

