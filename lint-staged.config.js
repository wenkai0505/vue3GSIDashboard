// lint-staged.config.js
module.exports = {
  "*.{ts,js,vue}": () => {
    return ["npm run lint:eslint"]
  }
  // "*.{ts,tsx}": () => {
  //   return ["npm run ts-check"]
  // }
}
