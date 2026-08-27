/**React Imports */
import React from 'react';

/**Local Imports */
import { BbpsFinalFormScreenStyles as styles } from './styles';
import useBbpsFinalFormViewModel from '../viewmodel/useBbpsFinalFormViewModel';

/**Components */
import { ContentLayout } from '@layout';
import ActionListCard from '@comp/action-list-card';
import ImageBox from '@comp/image-box';
import { View } from 'react-native';
import DataStateWrapper from '@comp/view-state';
import LoaderBox from '@comp/loader-box';
import NotFound from '@comp/not-found';
import BbpsDynamicForm from './dynamic-biller-form';
import BillImage from '@images/bill.svg';

const BbpsFinalFormScreen: React.FC = () => {
    const {
        scrollY,
        onScroll,
        scrollRef,
        biller,
        inputParams,
        isMobileChannelSupported,
        control,
        isLoading,
        isError,
        isBillFetchPending,
        isDirectPay,
        onSubmit,
    } = useBbpsFinalFormViewModel();

    return (
        <ContentLayout
            screenName={isDirectPay ? 'Recharge Details' : 'Fetch Bill'}
            isScreenBack
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            isScrollWhenLoading={isLoading}
            headerChildren={
                <View style={styles.np_bharat_connect_logo}>
                    <ImageBox
                        source={require('@images/bharat-connect/BC_primary.png')}
                        resizeMode="contain"
                    />
                </View>
            }
        >
            <ActionListCard
                title={biller.billerName}
                subtitle={biller.billerAliasName}
                titleProps={{ numberOfLines: 2 }}
                leading={
                    <View style={styles.np_biller_icon}>
                        {biller.billerIcon ? (
                            <ImageBox
                                source={biller.billerIcon}
                                resizeMode="contain"
                                imageStyle={styles.np_biller_icon}
                            />
                        ) : (
                            <BillImage width="100%" height="100%" />
                        )}
                    </View>
                }
            />
            <DataStateWrapper
                isLoading={isLoading}
                isError={isError}
                isEmpty={!isMobileChannelSupported || inputParams.length === 0}
                loadingComponent={<LoaderBox />}
                emptyComponent={
                    <NotFound
                        title={
                            !isMobileChannelSupported
                                ? 'This biller does not support payments through the agent channel.'
                                : 'No input fields available for this biller'
                        }
                        containerStyle={styles.np_state_container}
                    />
                }
            >
                <BbpsDynamicForm
                    inputParams={inputParams}
                    control={control}
                    onSubmit={onSubmit}
                    isSubmitting={isBillFetchPending}
                    isDirectPay={isDirectPay}
                />
            </DataStateWrapper>
        </ContentLayout>
    );
};

export default BbpsFinalFormScreen;
