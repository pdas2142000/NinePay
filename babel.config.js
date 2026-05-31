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
                    '@anim': './src/assets/animation',
                    '@svgs': './src/assets/svgs',
                    '@comp': './src/components/common',
                    '@layout': './src/components/layout',
                    '@hooks': './src/hooks',
                },
            },
        ],
        ['react-native-worklets/plugin'],
    ],
};
