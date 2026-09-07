import {
    fallbackServices,
    isFallbackServiceId,
    resolveHomeServices,
} from '../src/features/retailer/tab-screen/home-screen/helper/serviceFallback';

const liveServices = fallbackServices.map((service, index) => ({
    ...service,
    id: index + 1,
    subServices: [
        {
            id: index + 100,
            subServiceCode: service.subServices[0].subServiceCode,
            subServiceName: 'API name',
            displayName: 'API display name',
        },
    ],
}));

describe('home service fallback', () => {
    it.each([undefined, null, []])('fills an empty catalog: %s', (catalog) => {
        expect(resolveHomeServices(catalog)).toBe(fallbackServices);
    });

    it('uses fallback on API failure and returns real data after recovery', () => {
        expect(resolveHomeServices(liveServices, true)).toBe(fallbackServices);
        const recovered = resolveHomeServices(liveServices);
        expect(recovered[0]).toBe(liveServices[0]);
        expect(recovered[1]).toBe(liveServices[1]);
    });

    it('fills a missing section without replacing populated API data', () => {
        const result = resolveHomeServices([liveServices[0]]);
        expect(result[0]).toBe(liveServices[0]);
        expect(result[1]).toBe(fallbackServices[1]);
    });

    it('fills empty subservices while retaining the real service fields', () => {
        const result = resolveHomeServices([
            { ...liveServices[0], subServices: [] },
        ]);
        expect(result[0].id).toBe(liveServices[0].id);
        expect(result[0].subServices).toBe(fallbackServices[0].subServices);
    });

    it('gives all dummy items distinct IDs identifiable before navigation', () => {
        const ids = fallbackServices.flatMap((service) => [
            service.id,
            ...service.subServices.map((subService) => subService.id),
        ]);
        expect(new Set(ids).size).toBe(ids.length);
        expect(ids.every(isFallbackServiceId)).toBe(true);
        expect(isFallbackServiceId(123)).toBe(false);
        expect(isFallbackServiceId('real-api-id')).toBe(false);
    });
});
