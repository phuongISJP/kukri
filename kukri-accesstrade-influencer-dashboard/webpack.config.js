const { AngularWebpackPlugin } = require('@ngtools/webpack');

module.exports = {
    plugins: [
        new AngularWebpackPlugin({
            tsconfig: './tsconfig.app.json',
            sourceMap: true,
        }),
    ],
};
