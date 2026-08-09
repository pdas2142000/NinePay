module.exports = {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
        [
            'module-resolver',
            {
                root: ['./'],
                alias: {
                    '@assets': './src/assets',
                    '@images': './src/assets/images',
                    '@svgs': './src/assets/svgs',
                    '@comp': './src/components/common',
                    '@hooks': './src/hooks',
                    '@utils': './src/utils',
                    '@navigation': './src/navigation',
                    '@layout': './src/components/layout',
                    '@mediaPreview': './src/components/media-preview',
                    '@features': './src/features',
                    '@core': './src/core',
                    '@theme': './src/core/theme',
                    '@formFields': './src/components/form-fields',
                    '@store': './src/store',
                },
            },
        ],
        'react-native-reanimated/plugin',
    ],
};
