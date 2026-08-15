/**React Imports */
import React, { memo } from 'react';
import { FlatList, FlatListProps } from 'react-native';

type Props<T> = FlatListProps<T> & {
    animationEnabled?: boolean;
    animationDelay?: number;
    itemSpacing?: number;
};

function AnimatedFlatListComponent<T>({
    animationEnabled = true,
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
                    <React.Fragment key={info.index}>{content}</React.Fragment>
                );
            }}
        />
    );
}

export const AnimatedFlatList = memo(
    AnimatedFlatListComponent,
) as typeof AnimatedFlatListComponent;
