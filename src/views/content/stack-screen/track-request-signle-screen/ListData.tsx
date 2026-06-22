/**React Imports */
import { View, Text } from 'react-native';
import React from 'react';

/**Local Import */
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { listItemDataProps } from '@models/content-models/track-request/TrackRequestSingle.model';
import { colors, IconProps } from '../../../../theme';

/**Icons */
import RightIcon from '@svgs/angle-right.svg';

/**Components */
import Spinner from '@comp/spinner/Spinner';

/**Main Export */
const ListData: React.FC<listItemDataProps> = ({
    data,
    isFetching,
    loadingAttachmentId,
}) => {
    const showLoader = isFetching && loadingAttachmentId === data?.attachmentId;
    return (
        <View style={styles.np_list_box}>
            <View style={styles.np_file_name_box}>
                <Text
                    style={styles.np_file_name_text}
                    // numberOfLines={1}
                    // ellipsizeMode="tail"
                >
                    {data?.fileName}
                </Text>
                <Text style={styles.np_file_size_text}>{data?.fileSize}</Text>
            </View>
            {showLoader ? (
                <Spinner
                    {...{
                        size: 20,
                        strokeWidth: 3,
                    }}
                />
            ) : (
                <RightIcon {...IconProps(20)} fill={colors.np_primary} />
            )}
        </View>
    );
};

export default ListData;
