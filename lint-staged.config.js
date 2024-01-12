// lint-staged.config.js
module.exports = {
  "*.{ts,js,vue}": () => {
    return ["npm run lint:eslint", "git add"]
  }
  // "*.{ts,tsx}": () => {
  //   return ["npm run ts-check"]
  // }
}
