/**React Imports */
import React from 'react';
import { View } from 'react-native';

/**Components */
import Button from '@comp/button';
import ImageBox from '@comp/image-box';
import { ContentLayout } from '@layout';
import { DropdownForm, InputForm } from '@formFields';

/**Local Imports */
import { RaiseComplaintBuilder } from '../builder/raiseComplaint.builder';
import useRaiseComplaintViewModel from '../viewmodel/useRaiseComplaintViewModel';

/**Styles */
import { RaiseComplaintScreenStyles as styles } from './styles';

const RaiseComplaintScreen: React.FC = () => {
    const { scrollY, onScroll, scrollRef, control, onSubmit, isPending } =
        useRaiseComplaintViewModel();

    return (
        <ContentLayout 
            screenName="Raise Complaint"
            isScreenBack 
            scrollY={scrollY}
            onScroll={onScroll}
            scrollRef={scrollRef}
            contentStyle={styles.np_container}
            headerChildren={
                <View style={styles.np_bharat_connect_logo}>
                    <ImageBox
                        source={require('@images/bharat-connect/BC_primary.png')}
                        resizeMode="contain"
                    />
                </View>
            }
        >
            <View style={styles.np_form_card}>
                <View style={styles.np_form_container}>
                    {RaiseComplaintBuilder(control).map((item) => {
                        if (item.type === 'dropdown') {
                            return (
                                <DropdownForm
                                    key={item.name}
                                    {...item}
                                    options={item.options ?? []}
                                />
                            );
                        }

                        return <InputForm key={item.name} {...item} />;
                    })}
                </View>
                <Button
                    title="Submit Complaint"
                    onPress={onSubmit}
                    topMargin={0}
                    loading={isPending}
                    disabled={isPending}
                />
            </View>
        </ContentLayout>
    );
};

export default RaiseComplaintScreen;
