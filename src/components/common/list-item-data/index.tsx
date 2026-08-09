/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { ListItemDataStyles as styles } from './styles';

/**Types */
interface listItemDataProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
    other?: string;
    lineNo?: number;
    type?: string;
}

/**Main Export */
const ListItemData: React.FC<listItemDataProps> = ({ children, ...data }) => {
    return (
        <View style={styles.np_list_box}>
            <View style={styles.np_list_left_box}>
                <View style={styles.np_list_left_inner_box}>
                    {data?.title && (
                        <Text style={styles.np_list_left_text}>
                            {data?.title ?? ''}
                        </Text>
                    )}
                    {data?.other && (
                        <>
                            <View style={styles.np_dot} />
                            <Text
                                style={[
                                    styles.np_list_left_text,
                                    styles.np_date,
                                ]}
                            >
                                {data?.other.toLowerCase() ?? ''}
                            </Text>
                        </>
                    )}
                </View>
                {data?.description && (
                    <Text
                        style={styles.np_list_description}
                        numberOfLines={data?.lineNo ?? 2}
                        ellipsizeMode={`${
                            data?.type === 'history' ? 'middle' : 'tail'
                        }`}
                    >
                        {data?.description ?? ''}
                    </Text>
                )}
            </View>
            {children}
        </View>
    );
};

export default ListItemData;
