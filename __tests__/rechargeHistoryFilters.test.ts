import { getRechargeHistory } from '../src/features/retailer/stack-screen/history-details-screen/api/historyDetails.api';
import { historyDetailsKeys } from '../src/features/retailer/stack-screen/history-details-screen/api/historyDetails.key';
import { makeRequest } from '../src/core/network/makeRequest';

jest.mock('../src/core/network/makeRequest', () => ({
    makeRequest: jest.fn(),
}));
jest.mock('../src/utils', () => ({
    formatDate: (value: string) => value.slice(0, 10),
}));

const emptyFilters = {
    startDate: null,
    endDate: null,
    transactionStatus: null,
    billerCategory: null,
    paymentMode: null,
};

it('maps account, status and date range to recharge API keys without BBPS-only filters', () => {
    getRechargeHistory('user', 2, '  CUSTOMER123  ', {
        startDate: '2026-09-01',
        endDate: '2026-09-11',
        transactionStatus: 'SUCCESS',
        billerCategory: 'DTH',
        paymentMode: 'WALLET',
    });
    expect(makeRequest).toHaveBeenLastCalledWith(
        expect.objectContaining({
            params: {
                page: 2,
                size: 10,
                accountNumber: 'CUSTOMER123',
                status: 'SUCCESS',
                fromDate: '2026-09-01',
                toDate: '2026-09-11',
            },
        }),
    );
});

it('omits cleared filters and empty search from the request', () => {
    getRechargeHistory('user', 0, '  ', emptyFilters);
    expect(makeRequest).toHaveBeenLastCalledWith(
        expect.objectContaining({
            params: { page: 0, size: 10 },
        }),
    );
});

it('separates cached pages when the account or applied filters change', () => {
    const base = historyDetailsKeys.recharge('user', '', emptyFilters);
    expect(
        historyDetailsKeys.recharge('user', '123', emptyFilters),
    ).not.toEqual(base);
    expect(
        historyDetailsKeys.recharge('user', '', {
            ...emptyFilters,
            transactionStatus: 'FAILED',
        }),
    ).not.toEqual(base);
    expect(
        historyDetailsKeys.recharge('user', '', {
            ...emptyFilters,
            startDate: '2026-09-01',
            endDate: '2026-09-11',
        }),
    ).not.toEqual(base);
    expect(base.slice(0, 2)).toEqual(historyDetailsKeys.recharge('user'));
});
