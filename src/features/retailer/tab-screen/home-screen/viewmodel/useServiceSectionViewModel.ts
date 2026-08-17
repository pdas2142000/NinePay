/**React Imports */
import { useCallback, useMemo } from 'react';

/**Types */
import type { CategoryGridItem } from '@comp/category-grid';
import type { ServiceWithSubServices } from '../model/home.model';

/**Context */
import { useToast } from '@store/toast/toast.selector';

/**Navigation */
import { navigate } from '@navigation/navigationService';

/**Local Imports */
import { getSubServiceIcon } from '../helper/subServiceIcons';

const HOME_SUB_SERVICE_LIMIT = 4;

const useServiceSectionViewModel = (service: ServiceWithSubServices) => {
    const { showToast } = useToast();

    const title = service.displayName || service.serviceName;
    const items = useMemo<CategoryGridItem[]>(
        () =>
            service.subServices
                .slice(0, HOME_SUB_SERVICE_LIMIT)
                .map((subService) => ({
                    id: subService.id,
                    title: subService.displayName || subService.subServiceName,
                    ...getSubServiceIcon(subService),
                })),
        [service.subServices],
    );

    const handleSubServicePress = useCallback(
        (item: CategoryGridItem) => {
            showToast('info', `${item.title} is work in progress`);
        },
        [showToast],
    );

    const handleViewAll = useCallback(() => {
        navigate('ServicesScreen');
    }, []);

    return {
        title,
        items,
        showViewAll: service.subServices.length > HOME_SUB_SERVICE_LIMIT,
        handleSubServicePress,
        handleViewAll,
    };
};

export default useServiceSectionViewModel;
