const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://juice-shop:3000",
    video: false
  }
});
