import { Text, TouchableOpacity, View } from 'react-native';
import { ToggleButtonStyles as styles } from './styles';

type ToggleOption<T extends string> = {
    label: string;
    value: T;
};

interface ToggleProps<T extends string> {
    options: ToggleOption<T>[];
    value: T;
    onChange: (value: T) => void;
}

const ToggleButton = <T extends string>({
    options,
    value,
    onChange,
}: ToggleProps<T>) => {
    return (
        <View style={styles.toggleContainer}>
            {options.map((item) => (
                <TouchableOpacity
                    key={item.value}
                    style={[
                        styles.toggleButton,
                        value === item.value && styles.activeButton,
                    ]}
                    onPress={() => onChange(item.value)}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            value === item.value && styles.activeText,
                        ]}
                    >
                        {item.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

export default ToggleButton;
