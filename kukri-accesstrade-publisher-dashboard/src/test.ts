// This file is required by karma.conf.js and loads recursively all the .spec and framework files

import 'zone.js/dist/zone-testing';
import { getTestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { SpecReporter } from "jasmine-spec-reporter";

declare const require: any;

let specReporter = new SpecReporter( {
    spec: {
        displayStacktrace: true
    },
    summary: {
        displayDuration: false
    }
} );

jasmine.getEnv().addReporter( specReporter );

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting()
);
// Then we find all the tests.
const context = require.context( './', true, /\.spec\.ts$/ );
// And load the modules.
context.keys().map( context );
