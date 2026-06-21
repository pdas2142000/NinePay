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
                    '@screens': './src/views/',
                },
            },
        ],
        'react-native-reanimated/plugin',
    ],
};
