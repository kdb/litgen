// Webpack
const path = require('path')
const webpack = require('webpack')

// Plugins
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CopyPlugin = require('copy-webpack-plugin');

// Environment
let isProd = false;
if(process.env.NODE_ENV == 'development'){
    isProd = false;
}else{
    isProd = true
}

/* ------------------------------------------------------ */
// COMMON

const config = {
    mode: process.env.NODE_ENV,
    entry: {
        bundle: './resources/js/index.js'
    },
    output: {
        path: path.join(__dirname, 'public'),
        publicPath: '/',
        filename: 'js/bundle.js'
    },
    devtool: isProd ? false : 'source-map',
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /(node_modules|bower_components)/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                        plugins: ['@babel/plugin-proposal-object-rest-spread']
                    }
                }
            },
            {
                test: /\.(scss|sass|css)$/,
                use: [MiniCssExtractPlugin.loader,  'css-loader', 'sass-loader']
            },
            {
                test: /\.html$/,
                use: 'html-loader'
            },
            {
                test: /\.(png|jpg|svg|gif|ico)$/,
                use: [
                    {
                        loader: 'file-loader',
                        options: {
                            name: '[name].[ext]',
                            outputPath: 'img/'
                        }
                    },
                    'img-loader' // Calling img loader
                ]
            }
        ]
    },
    plugins: [
        new MiniCssExtractPlugin({
            // Options similar to the same options in webpackOptions.output
            // both options are optional
            filename: 'css/[name].css',
            chunkFilename: 'css/[id].css'
        }),
        new CopyPlugin({
            patterns: [
                { from: 'resources/img/favicons', to: 'img/favicons' }
            ]
        }),
    ]
}

/* ------------------------------------------------------ */
// DEVELOPMENT

if (process.env.NODE_ENV == 'development') {
    config.devServer = {
        static: {
            directory: "./public", // Which root-folder devServer should serve
            watch: true,
        },
        historyApiFallback: true,
        hot: true,
        stats: {
            assets: false,
            hash: false,
            modules: false,
            publicPath: false,
            entrypoints: false,
            version: false,
            warnings: true,
            colors: true,
            children: false,
            chunks: false,
            chunkOrigins: false
        }
    }
}

/* ------------------------------------------------------ */
// PRODUCTION

if (process.env.NODE_ENV == 'production') {
    config.output.filename = 'js/bundle.js'
}

module.exports = config
