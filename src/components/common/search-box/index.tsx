import React, { useEffect, useMemo, useState } from 'react';
import { TextInput, View, TouchableOpacity } from 'react-native';
import { debounce } from 'lodash';
import { SearchBoxStyles as styles } from './styles';
import SearchIcon from '@svgs/search.svg';
import ClearIcon from '@svgs/cross.svg';
import { colors, IconProps } from '../../../theme';

interface SearchBoxProps {
    value?: string;
    onSearch: (text: string) => void;
    placeholder?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({
    value = '',
    onSearch,
    placeholder = 'Search...',
}) => {
    const [searchText, setSearchText] = useState(value);

    const debouncedSearch = useMemo(
        () =>
            debounce((text: string) => {
                onSearch(text);
            }, 500),
        [onSearch],
    );

    const handleChangeText = (text: string) => {
        setSearchText(text);
        debouncedSearch(text);
    };

    const handleClear = () => {
        setSearchText('');
        debouncedSearch('');
        onSearch('');
    };

    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    return (
        <View style={styles.container}>
            {/* Search Icon */}
            <SearchIcon {...IconProps(17)} fill={colors.np_primary} />

            <TextInput
                value={searchText}
                onChangeText={handleChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.np_text + '80'}
                style={styles.input}
            />

            {/* Clear Button */}
            {searchText.length > 0 && (
                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={handleClear}
                >
                    <ClearIcon {...IconProps(16)} fill={colors.np_primary} />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default SearchBox;
