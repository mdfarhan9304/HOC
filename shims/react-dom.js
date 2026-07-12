// Shim for react-dom in React Native environment.
// react-aria pulls in react-dom but React Native doesn't ship it.
// We provide a minimal stub so the bundler can resolve the module.
module.exports = {
  // flushSync is used by react-aria for animations; no-op is safe on RN.
  flushSync: (fn) => fn(),
  findDOMNode: () => null,
  createPortal: (children) => children,
  render: () => null,
  unmountComponentAtNode: () => false,
  unstable_batchedUpdates: (fn) => fn(),
};
