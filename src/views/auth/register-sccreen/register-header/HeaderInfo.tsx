/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/*Local Import*/
import { RegisterScreenStyles as styles } from '../styles';
import { colors } from '../../../../theme';


/*Types*/
interface HeaderInfoProps {
    title: string;
    description: string;
    subText: string;
}

/*Main export*/
const HeaderInfo: React.FC<HeaderInfoProps> = ({
    title,
    description,
    subText,
}) => {
    return (
        <View style={styles.np_header_info}>
            <Text style={styles.np_header_title}>
                {title}
                <Text style={{ color: colors.np_orange }}>{subText}</Text>
            </Text>
            <Text style={styles.np_header_description}>{description}</Text>
        </View>
    );
};

export default HeaderInfo;
