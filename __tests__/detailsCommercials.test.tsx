import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { Text, TouchableOpacity } from 'react-native';

import DetailsCommercials from '../src/components/common/details-commercials';

describe('DetailsCommercials', () => {
    it('renders deduction values with a minus sign and keeps the net total positive', () => {
        let component: renderer.ReactTestRenderer;

        act(() => {
            component = renderer.create(
                <DetailsCommercials
                    details={{
                        items: [
                            { label: 'Gross Commission', value: 0.44 },
                            { label: 'GST', value: -0.07 },
                            { label: 'TDS', value: -0.07 },
                            { label: 'Total Tax', value: -0.14 },
                        ],
                        total: 0.3,
                        totalLabel: 'Net Commission',
                    }}
                />,
            );
        });

        act(() => {
            component!.root.findByType(TouchableOpacity).props.onPress();
        });

        const textValues = component!.root
            .findAllByType(Text)
            .map((node) => node.props.children)
            .flat()
            .filter((child) => typeof child === 'string');

        expect(textValues).toContain('₹0.44');
        expect(textValues).toContain('-₹0.07');
        expect(textValues).toContain('₹0.30');
    });
});
