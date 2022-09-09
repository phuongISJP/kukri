// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('@angular-devkit/build-angular/plugins/karma'),
      require("karma-spec-reporter")
    ],
    client: {
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
      reporters: ['spec'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['ChromeHeadless'],
    customLaunchers: {
        ChromeNoSandBox: {
            base: 'Chrome',
            flags: [
                '--headless',
                '--no-sandbox',
                '--disable-gpu'
            ]
        }
    },
    singleRun: false,
    browserNoActivityTimeout: 180000,
    captureTimeout: 180000,
    browserDisconnectTolerance: 3,
    retryLimit: 3,
    browserDisconnectTimeout: 180000,
    restartOnFileChange: true
  });
};
