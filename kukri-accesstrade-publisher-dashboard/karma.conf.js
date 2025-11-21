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
            require('karma-coverage-istanbul-reporter'),
            require('karma-mocha-reporter')
        ],
        client: {
            jasmine: {
                random: false
            },
            clearContext: false,
            captureConsole: false
        },
        reporters: ['mocha', 'coverage-istanbul'],
        mochaReporter: {
            symbols: {
                success: '✔',
                info: 'ℹ',
                warning: '⚠',
                error: '✖'
            }
        },
        coverageIstanbulReporter: {
            dir: require('path').join(__dirname, './coverage'),
            reports: ['html', 'lcovonly', 'text', 'text-summary'],
            fixWebpackSourcePaths: true,
            combineBrowserReports: true,
            skipFilesWithNoCoverage: true,
            'report-config': {
                text: { file: null },
                'text-summary': { file: null }
            },
            thresholds: {
                statements: 40,
                branches: 40,
                functions: 40,
                lines: 40
            }
        },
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
                    '--disable-gpu',
                    '--disable-web-security',
                    '--disable-features=VizDisplayCompositor',
                    '--remote-debugging-port=9222'
                ]
            }
        },
        concurrency: 1,
        singleRun: false,
        browserNoActivityTimeout: 180000,
        captureTimeout: 180000,
        browserDisconnectTolerance: 3,
        retryLimit: 3,
        browserDisconnectTimeout: 180000,
        restartOnFileChange: false
    });
};
