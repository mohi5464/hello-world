const webpack = require('webpack');
const WebpackDevServer = require('webpack-dev-server');
const config = require('./webpack.config.js');

const compiler = webpack(config);

const server = new WebpackDevServer(
  {
    static: {
      directory: './public', // or whatever your public folder is
    },
    hot: true,
    historyApiFallback: true,
    port: 3000,
    open: true, // auto-opens browser
  },
  compiler
);

server.startCallback(() => {
  console.log('🚀 Serving your awesome project at http://localhost:3000/');
});
