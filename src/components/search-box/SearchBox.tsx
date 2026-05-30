import { View, TextInput, TouchableOpacity } from 'react-native';
import React, { useMemo, useState } from 'react';
import { SearchBoxStyles as styles } from './style';
import debounce from 'lodash/debounce';
import SearchIcon from '@svgs/search.svg';
import CrossIcon from '@svgs/cross.svg';
import { colors, IconProps } from '../../theme';

type SearchBoxProps = {
    placeholder?: string;
    value?: string;
    onSearch: (text: string) => void;
    debounceTime?: number;
};

const SearchBox: React.FC<SearchBoxProps> = ({
    placeholder = 'Search...',
    value = '',
    onSearch,
    debounceTime = 800,
}) => {
    const [text, setText] = useState(value);

    // 🔥 debounce only once
    const debouncedSearch = useMemo(() => {
        return debounce((txt: string) => {
            onSearch(txt);
        }, debounceTime);
    }, [onSearch, debounceTime]);

    const handleChange = (t: string) => {
        setText(t);
        debouncedSearch(t);
    };

    const handleClear = () => {
        setText('');
        onSearch(''); // instantly clear results
    };

    return (
        <View style={styles.np_container}>
            <View style={styles.np_left_icon}>
                <SearchIcon {...IconProps(15)} fill={colors.np_text + 'CC'} />
            </View>
            <TextInput
                value={text}
                placeholder={placeholder}
                onChangeText={handleChange}
                style={styles.np_input}
                placeholderTextColor={colors.np_text + '80'}
            />
            {text.length > 0 && (
                <TouchableOpacity
                    onPress={handleClear}
                    style={styles.np_clear_button}
                    activeOpacity={0.7}
                >
                    <CrossIcon {...IconProps(15)} fill={colors.np_text} />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default SearchBox;
