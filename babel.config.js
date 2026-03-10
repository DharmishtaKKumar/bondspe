// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
//   plugins: [
//     'react-native-reanimated/plugin'
//   ],
//   env: {
//     production: {
//       plugins: ['transform-remove-console'],
//     },
//   },
// };


module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // 🔹 MobX decorators (MUST be first)
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-class-properties', { loose: true }],
    ['@babel/plugin-proposal-private-methods', { loose: true }],
    ['@babel/plugin-proposal-private-property-in-object', { loose: true }],

    // 🔹 Path aliases
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
        alias: {
          App: './App',
          Src: './App/Src',
          Components: './App/Src/Components',
        },
      },
    ],

    // 🔹 MUST be last
    'react-native-reanimated/plugin',
  ],
  env: {
    production: {
      plugins: ['transform-remove-console'],
    },
  },
};

