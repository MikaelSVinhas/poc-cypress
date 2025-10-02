const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "tg4j17",
  
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false
  },
});
