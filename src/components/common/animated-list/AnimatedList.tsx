import React, { memo } from 'react';
import { FlatList, FlatListProps } from 'react-native';
import AnimateView from '../animate-view/AnimateView';

type Props<T> = FlatListProps<T> & {
    animationEnabled?: boolean;
    animationDelay?: number;
    itemSpacing?: number;
};

function AnimatedFlatListComponent<T>({
    animationEnabled = true,
    animationDelay = 100,
    renderItem,
    itemSpacing = 10,
    ...rest
}: Props<T>) {
    return (
        <FlatList
            {...rest}
            contentContainerStyle={[
                rest.contentContainerStyle,
                { gap: itemSpacing },
            ]}
            renderItem={(info) => {
                if (!renderItem) return null;

                const content = renderItem(info);

                if (!animationEnabled) {
                    return content;
                }

                return (
                    <AnimateView
                        translateY={20}
                        opacityValue={1}
                        initialScale={0.96}
                        scale={1}
                        duration={450}
                        delay={info.index * animationDelay}
                    >
                        {content}
                    </AnimateView>
                );
            }}
        />
    );
}

export const AnimatedFlatList = memo(
    AnimatedFlatListComponent,
) as typeof AnimatedFlatListComponent;
