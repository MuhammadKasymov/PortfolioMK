import path from 'node:path'
import { fileURLToPath } from 'node:url'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'

const root = path.dirname(fileURLToPath(import.meta.url))

export default (_env, { mode }) => {
  const production = mode === 'production'
  const styleLoader = production ? MiniCssExtractPlugin.loader : 'style-loader'

  return {
    context: root,
    entry: { app: './src/main.tsx' },
    output: {
      path: path.join(root, 'dist'),
      filename: production ? 'assets/[name].[contenthash:8].js' : 'assets/[name].js',
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
      clean: true,
    },
    devtool: production ? false : 'eval-cheap-module-source-map',
    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
      alias: { '@styles': path.join(root, 'src/styles') },
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          include: path.join(root, 'src'),
          use: {
            loader: 'ts-loader',
            options: { transpileOnly: true, compilerOptions: { noEmit: false } },
          },
        },
        {
          test: /\.css$/i,
          use: [styleLoader, 'css-loader'],
        },
        {
          test: /\.less$/i,
          use: [styleLoader, 'css-loader', 'less-loader'],
        },
        { test: /\.(jpe?g|woff2?)$/i, type: 'asset/resource' },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({ template: './index.html' }),
      ...(production ? [new MiniCssExtractPlugin({ filename: 'assets/[name].[contenthash:8].css' })] : []),
    ],
    devServer: {
      host: '127.0.0.1',
      port: 5173,
      static: false,
      client: production ? false : { overlay: true },
    },
  }
}
