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
                    // '@anim': './src/assets/animation',
                    // '@comp': './src/components/common',
                    // '@layout': './src/components/layout',
                    // '@hooks': './src/hooks',
                },
            },
        ],
        ['react-native-worklets/plugin'],
    ],
};
