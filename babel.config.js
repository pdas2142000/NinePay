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
                },
            },
        ],
        ['react-native-worklets/plugin'],
    ],
};
