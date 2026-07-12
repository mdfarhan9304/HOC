const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

// react-aria (pulled in by @gluestack-ui/overlay) imports react-dom, which
// doesn't exist in React Native. Alias it to a lightweight shim.
config.resolver = config.resolver || {};
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  'react-dom': path.resolve(__dirname, 'shims/react-dom.js'),
};

module.exports = withNativeWind(config, { input: './global.css' });
