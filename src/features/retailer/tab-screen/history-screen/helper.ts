//** TODO: Before integration real api data remove this data */
export const bbpsServiceHistory = [
    {
        id: '1',
        transactionId: 'NPBBPS260824001245',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'ELECTRICITY',
        serviceName: 'Electricity',
        billerName: 'CESC Limited', //CC016237BAAG00075250

        customerParams: [
            {
                label: 'Consumer ID',
                key: 'consumer_id',
                value: '10234567891',
            },
        ],

        customerName: 'Pratik Kumar Das',
        amount: 1250,
        convenienceFee: 10,
        totalAmount: 1260,
        paymentMode: 'WALLET',
        status: 'SUCCESS',
        transactionDate: '2026-08-24T10:30:00',
    },
    {
        id: '2',
        transactionId: 'NPBBPS260824002156',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'DTH',
        serviceName: 'DTH Recharge',
        billerName: 'Tata Play',

        customerParams: [
            {
                label: 'Subscriber ID',
                key: 'subscriber_id',
                value: '1045872639',
            },
        ],

        customerName: 'Rahul Sharma',
        amount: 450,
        convenienceFee: 5,
        totalAmount: 455,
        paymentMode: 'UPI',
        status: 'SUCCESS',
        transactionDate: '2026-08-23T18:45:00',
    },
    {
        id: '3',
        transactionId: 'NPBBPS260824003427',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'MOBILE_POSTPAID',
        serviceName: 'Mobile Postpaid',
        billerName: 'Jio Postpaid',

        customerParams: [
            {
                label: 'Mobile Number',
                key: 'mobile_number',
                value: '9876543245',
            },
        ],

        customerName: 'Amit Das',
        amount: 699,
        convenienceFee: 0,
        totalAmount: 699,
        paymentMode: 'WALLET',
        status: 'FAILED',
        transactionDate: '2026-08-22T14:15:00',
        failureReason: 'Payment could not be processed',
    },
    {
        id: '4',
        transactionId: 'NPBBPS260824004731',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'LPG_GAS',
        serviceName: 'LPG Gas',
        billerName: 'Bharat Gas',

        customerParams: [
            {
                label: 'LPG ID',
                key: 'lpg_id',
                value: '37500192837461562',
            },
            {
                label: 'Distributor Code',
                key: 'distributor_code',
                value: '110245',
            },
        ],

        customerName: 'Sneha Roy',
        amount: 875,
        convenienceFee: 8,
        totalAmount: 883,
        paymentMode: 'NET_BANKING',
        status: 'PENDING',
        transactionDate: '2026-08-21T11:20:00',
    },
    {
        id: '5',
        transactionId: 'NPBBPS260824005942',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'FASTAG',
        serviceName: 'FASTag Recharge',
        billerName: 'HDFC Bank FASTag',

        customerParams: [
            {
                label: 'Vehicle Number',
                key: 'vehicle_number',
                value: 'WB24AB1234',
            },
        ],

        customerName: 'Suman Ghosh',
        amount: 500,
        convenienceFee: 5,
        totalAmount: 505,
        paymentMode: 'WALLET',
        status: 'SUCCESS',
        transactionDate: '2026-08-20T09:10:00',
    },
    {
        id: '6',
        transactionId: 'NPBBPS260824006153',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'BROADBAND',
        serviceName: 'Broadband',
        billerName: 'Airtel Broadband',

        customerParams: [
            {
                label: 'Account Number',
                key: 'account_number',
                value: '70019485632',
            },
        ],

        customerName: 'Rajesh Kumar',
        amount: 999,
        convenienceFee: 10,
        totalAmount: 1009,
        paymentMode: 'WALLET',
        status: 'SUCCESS',
        transactionDate: '2026-08-19T15:30:00',
    },
    {
        id: '7',
        transactionId: 'NPBBPS260824007264',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'WATER',
        serviceName: 'Water Bill',
        billerName: 'Kolkata Municipal Corporation',

        customerParams: [
            {
                label: 'Consumer Number',
                key: 'consumer_number',
                value: 'KMC20394851',
            },
        ],

        customerName: 'Suman Ghosh',
        amount: 520,
        convenienceFee: 5,
        totalAmount: 525,
        paymentMode: 'UPI',
        status: 'SUCCESS',
        transactionDate: '2026-08-18T10:25:00',
    },
    {
        id: '8',
        transactionId: 'NPBBPS260824008375',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'PIPED_GAS',
        serviceName: 'Piped Gas',
        billerName: 'Indraprastha Gas Limited',

        customerParams: [
            {
                label: 'BP Number',
                key: 'bp_number',
                value: '4009827651',
            },
        ],

        customerName: 'Sneha Roy',
        amount: 875,
        convenienceFee: 8,
        totalAmount: 883,
        paymentMode: 'WALLET',
        status: 'PROCESSING',
        transactionDate: '2026-08-17T13:40:00',
    },
    {
        id: '9',
        transactionId: 'NPBBPS260824009486',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'LOAN_REPAYMENT',
        serviceName: 'Loan Repayment',
        billerName: 'Bajaj Finance Limited',

        customerParams: [
            {
                label: 'Loan Account Number',
                key: 'loan_account_number',
                value: 'LAN9087456213',
            },
            {
                label: 'Registered Mobile Number',
                key: 'mobile_number',
                value: '98XXXXXX21',
            },
        ],

        customerName: 'Rakesh Das',
        amount: 3500,
        convenienceFee: 15,
        totalAmount: 3515,
        paymentMode: 'NET_BANKING',
        status: 'FAILED',
        transactionDate: '2026-08-16T17:55:00',
        failureReason: 'Transaction declined by the bank',
    },
    {
        id: '10',
        transactionId: 'NPBBPS260824010597',
        referenceId: 'CC016237BAAG00075250',

        serviceType: 'INSURANCE',
        serviceName: 'Insurance Premium',
        billerName: 'LIC of India',

        customerParams: [
            {
                label: 'Policy Number',
                key: 'policy_number',
                value: 'LIC938475621',
            },
            {
                label: 'Date of Birth',
                key: 'date_of_birth',
                value: '15-06-1995',
            },
        ],

        customerName: 'Ankit Sharma',
        amount: 2450,
        convenienceFee: 12,
        totalAmount: 2462,
        paymentMode: 'WALLET',
        status: 'PENDING',
        transactionDate: '2026-08-15T09:35:00',
    },
];

export type BbpsServiceHistoryItem = (typeof bbpsServiceHistory)[number];
