/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Local Imports */
import useAllSubServicesViewModel from '../viewmodel/useAllSubServicesViewModel';

/**Components */
import { ContentLayout } from '@layout';
import CategoryGrid from '@comp/category-grid';
import NotFound from '@comp/not-found';
import SectionHeader from '@comp/section-header';

/**Images */
import BharatConnectIcon from '@images/bharat-connect/bc_promary.svg';

/**Styles */
import { AllSubServicesScreenStyles as styles } from './styles';

const AllSubServicesScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        title,
        serviceCode,
        items,
        bbpsSections,
        rechargeSections,
        handleSubServicePress,
    } = useAllSubServicesViewModel();

    return (
        <ContentLayout
            screenName={title}
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            headerChildren={
                serviceCode === 'BBPS' ? (
                    <View style={styles.np_header_image}>
                        <BharatConnectIcon width="100%" height="100%" />
                    </View>
                ) : undefined
            }
        >
            {items.length ? (
                serviceCode === 'BBPS' ? (
                    <View style={styles.np_sections}>
                        {bbpsSections.map((section) => (
                            <View
                                key={section.title}
                                style={styles.np_section}
                            >
                                <SectionHeader
                                    title={section.title}
                                    subtitle={section.subtitle}
                                    style={styles.np_section_header}
                                />
                                <CategoryGrid
                                    data={section.data}
                                    onItemPress={handleSubServicePress}
                                />
                            </View>
                        ))}
                    </View>
                ) : serviceCode === 'RC_RECHARGE' ? (
                    <View style={styles.np_sections}>
                        {rechargeSections.map((section) => (
                            <View key={section.title} style={styles.np_section}>
                                <SectionHeader
                                    title={section.title}
                                    style={styles.np_section_header}
                                    subtitle={section.subtitle}
                                />
                                <CategoryGrid
                                    data={section.data}
                                    onItemPress={handleSubServicePress}
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    <CategoryGrid
                        data={items}
                        onItemPress={handleSubServicePress}
                    />
                )
            ) : (
                <NotFound
                    title={`No ${title} services available`}
                    containerStyle={styles.np_empty_state}
                    isHideAnim
                />
            )}
        </ContentLayout>
    );
};

export default AllSubServicesScreen;
