
// Kill a warning.
console.warn = jest.fn((string) => {
    if (!string.match(/^Warning: componentWill(ReceiveProps|Mount) has been renamed/)) {
        // Can't use warn, so log instead.
        console.log(string)
    }
});

// The uuid package uses crypto, which isn't defined per default in
// jsdom. So polyfill it.
const crypto = require('crypto');

Object.defineProperty(global.self, 'crypto', {
  value: {
    getRandomValues: arr => crypto.randomBytes(arr.length)
  }
});
