/**React Imports */
import React from 'react';
import {
    StyleProp,
    TextInput,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';

/**Icons */
import CrossIcon from '@svgs/circle-cross.svg';
import SearchIcon from '@svgs/search.svg';

/**Styles */
import { colors, IconProps } from '@theme';
import { SearchBarStyles as styles } from './styles';

interface SearchBarProps {
    value: string;
    onChangeText: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
    accessibilityLabel?: string;
    clearAccessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
}

const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onChangeText,
    onClear,
    placeholder = 'Search',
    accessibilityLabel = 'Search',
    clearAccessibilityLabel = 'Clear search',
    style,
}) => (
    <View style={[styles.np_container, style]}>
        <SearchIcon {...IconProps(18)} fill={colors.np_primary} />
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={colors.np_gray}
            style={styles.np_input}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel={accessibilityLabel}
        />
        {value.length > 0 ? (
            <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={clearAccessibilityLabel}
                activeOpacity={0.7}
                onPress={onClear}
                style={styles.np_clear_button}
                hitSlop={8}
            >
                <CrossIcon {...IconProps(16)} fill={colors.np_error} />
            </TouchableOpacity>
        ) : null}
    </View>
);

export default SearchBar;
