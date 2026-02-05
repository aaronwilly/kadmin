const path = require('path');

module.exports = {
  // Add these if not defined elsewhere
  entry: './src/index.jsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        include: /node_modules\/chart\.js/, // or use path.resolve if preferred
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
    ],
  },

  resolve: {
    alias: {
      components: path.resolve(__dirname, 'src/components/'),
    },
  },
};
