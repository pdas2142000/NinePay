// import { useCallback, useState } from 'react';
// import RNFS from 'react-native-fs';
// import { Platform } from 'react-native';

// type DocumentType = 'id_card' | 'certificate';

// const useDocumentDownload = () => {
//     const [isDownloading, setIsDownloading] = useState(false);

//     const downloadDocument = useCallback(
//         async (fileUrl: string, type: DocumentType) => {
//             try {
//                 if (!fileUrl) {
//                     throw new Error('File URL is missing');
//                 }

//                 setIsDownloading(true);

//                 /**
//                  * Get file name dynamically from URL
//                  *
//                  * Example:
//                  * https://example.com/files/ABC_ID_CARD.pdf
//                  *
//                  * Result:
//                  * ABC_ID_CARD.pdf
//                  */
//                 const urlWithoutQuery = fileUrl.split('?')[0];

//                 const urlFileName = urlWithoutQuery.split('/').pop();

//                 const fileName =
//                     urlFileName && urlFileName.includes('.')
//                         ? decodeURIComponent(urlFileName)
//                         : `${type}_${Date.now()}.pdf`;

//                 const directoryPath =
//                     Platform.OS === 'android'
//                         ? RNFS.DownloadDirectoryPath
//                         : RNFS.DocumentDirectoryPath;

//                 const filePath = `${directoryPath}/${fileName}`;

//                 /**
//                  * Remove old file if already exists
//                  */
//                 if (await RNFS.exists(filePath)) {
//                     await RNFS.unlink(filePath);
//                 }

//                 /**
//                  * Download
//                  */
//                 const downloadResult = await RNFS.downloadFile({
//                     fromUrl: fileUrl,
//                     toFile: filePath,
//                     background: true,
//                     discretionary: true,
//                     progressDivider: 10,
//                 }).promise;

//                 if (downloadResult.statusCode !== 200) {
//                     throw new Error(
//                         `Download failed with status code ${downloadResult.statusCode}`,
//                     );
//                 }

//                 return {
//                     success: true,
//                     filePath,
//                     fileName,
//                 };
//             } catch (error) {
//                 console.error('Document download error:', error);

//                 return {
//                     success: false,
//                     filePath: '',
//                     fileName: '',
//                     error,
//                 };
//             } finally {
//                 setIsDownloading(false);
//             }
//         },
//         [],
//     );

//     return {
//         downloadDocument,
//         isDownloading,
//     };
// };

// export default useDocumentDownload;
