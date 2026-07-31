/**React Imports */
import React, { useMemo } from 'react';
import { ActivityIndicator } from 'react-native';
import { Pressable, Text, View } from 'react-native';

/**Icon */
import CircleIcon from '@svgs/circle.svg';
import CheckIcon from '@svgs/check-circle.svg';

/** Libraries */
import WebView from 'react-native-webview';

/*Local Import*/
import useTermsAndConditionViewModel from '@viewmodels/auth-viewmodels/useTermsAndConditionViewModel';

/**Components */
import Button from '@comp/button/Button';
import LoaderBox from '@comp/loader-box/LoaderBox';

/**Styles */
import { colors, IconProps } from '../../../theme';
import { TermsAndConditionsStyles as styles } from './styles';
import { getPdfViewerHtml } from './pdfViewerHtml';

/*Main Export*/
const TermsAndConditions: React.FC = () => {
    const {
        isChecked,
        setIsChecked,
        onAgreementSubmit,
        isLoading,
        isTermAndConditionLoading,
        termAndConditionPdf,
    } = useTermsAndConditionViewModel();

    const pdfUrl =
        termAndConditionPdf?.url ?? 'https://pdfobject.com/pdf/sample.pdf';

    const htmlContent = useMemo(() => getPdfViewerHtml(pdfUrl), [pdfUrl]);

    return (
        <View style={styles.np_container}>
            {isTermAndConditionLoading ? (
                <LoaderBox />
            ) : pdfUrl ? (
                <>
                    <View style={styles.np_webview_box}>
                        <WebView
                            source={{ html: htmlContent }}
                            style={styles.np_webview}
                            javaScriptEnabled
                            domStorageEnabled
                            startInLoadingState
                            renderLoading={() => (
                                <View style={styles.np_loader}>
                                    <ActivityIndicator size="large" />
                                </View>
                            )}
                            onError={(error) => {
                                console.log(
                                    'WebView Error:',
                                    error.nativeEvent,
                                );
                            }}
                        />
                    </View>
                    <View style={styles.np_info_box}>
                        <Pressable
                            onPress={() => setIsChecked(!isChecked)}
                            style={styles.np_info_footer_box}
                        >
                            {isChecked ? (
                                <CheckIcon
                                    {...IconProps(20)}
                                    fill={colors.np_primary}
                                />
                            ) : (
                                <CircleIcon
                                    {...IconProps(20)}
                                    fill={colors.np_primary + '33'}
                                />
                            )}
                            <View style={styles.np_info_text_box}>
                                <Text style={styles.np_info_footer_text}>
                                    I have read and agree to the{' '}
                                    <Text style={styles.np_link_text}>
                                        Terms & Conditions
                                    </Text>
                                    .
                                </Text>
                            </View>
                        </Pressable>
                        <Button
                            {...{
                                title: 'Final Submit',
                                onPress: onAgreementSubmit,
                                loading: isLoading,
                                disabled: isLoading || !isChecked,
                            }}
                        />
                    </View>
                </>
            ) : (
                <>
                    <Text style={styles.text}>
                        Unable to load Terms & Conditions. Please try again.
                    </Text>
                    <View style={styles.np_info_box}>
                        <Pressable
                            onPress={() => setIsChecked(!isChecked)}
                            style={styles.np_info_footer_box}
                        >
                            {isChecked ? (
                                <CheckIcon
                                    {...IconProps(20)}
                                    fill={colors.np_primary}
                                />
                            ) : (
                                <CircleIcon
                                    {...IconProps(20)}
                                    fill={colors.np_primary + '33'}
                                />
                            )}
                            <View style={styles.np_info_text_box}>
                                <Text style={styles.np_info_footer_text}>
                                    I have read and agree to the{' '}
                                    <Text style={styles.np_link_text}>
                                        Terms & Conditions
                                    </Text>
                                    .
                                </Text>
                            </View>
                        </Pressable>
                        <Button
                            {...{
                                title: 'Final Submit',
                                onPress: onAgreementSubmit,
                                loading: isLoading,
                                disabled: isLoading || !isChecked,
                            }}
                        />
                    </View>
                </>
            )}
        </View>
    );
};

export default TermsAndConditions;
