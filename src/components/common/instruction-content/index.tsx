/**React Imports */
import React from 'react';
import { Text, View } from 'react-native';

/**Styles */
import { InstructionContentStyles as styles } from './styles';

export interface InstructionSection {
    title: string;
    items: string[];
}

interface InstructionContentProps {
    description: string;
    sections: InstructionSection[];
}

const InstructionContent: React.FC<InstructionContentProps> = ({
    description,
    sections,
}) => (
    <View style={styles.container}>
        <View style={styles.introCard}>
            <View style={styles.introAccent} />
            <Text style={styles.description}>{description}</Text>
        </View>

        {sections.map((section) => (
            <View key={section.title} style={styles.section}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <View style={styles.listCard}>
                    {section.items.map((item, index) => (
                        <View key={item}>
                            <View style={styles.itemRow}>
                                <View style={styles.bullet} />
                                <Text style={styles.itemText}>{item}</Text>
                            </View>
                            {index !== section.items.length - 1 && (
                                <View style={styles.divider} />
                            )}
                        </View>
                    ))}
                </View>
            </View>
        ))}
    </View>
);

export default InstructionContent;
