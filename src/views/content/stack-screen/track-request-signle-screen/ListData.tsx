import { View, Text } from 'react-native';
import React from 'react';
import { TrackRequestSingleScreenStyles as styles } from './styles';
import { attachmentDataType } from '../../../../models/content-models/track-request/TrackRequestSingle.model';
import RightIcon from '@svgs/angle-right.svg';
import { colors, IconProps } from '../../../../theme';
import Spinner from '@comp/spinner/Spinner';

interface listItemDataProps {
    data?: attachmentDataType;
    isFetching: boolean;
    loadingAttachmentId: string | null;
}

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
