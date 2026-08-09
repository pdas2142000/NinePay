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
                    '@layout': './src/components/layout',
                    '@features': './src/features',
                    '@models': './src/models',
                    '@context': './src/context',
                    '@formsCore': './src/components/forms/core',
                    '@formsField': './src/components/forms/fields',
                    '@services': './src/services',
                    '@store': './src/store',
                },
            },
        ],
        'react-native-reanimated/plugin',
    ],
};
