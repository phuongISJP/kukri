import { SpecReporter } from "jasmine-spec-reporter";

let myReporter = {
    jasmineStarted: function(suiteInfo) {
    },

    suiteStarted: function(result) {
    },

    specStarted: function ( result ) {
        console.log( "Executing: " + result.fullName )
    },

    specDone: function(result) {
    },

    suiteDone: function(result) {
    },

    jasmineDone: function(result) {
    }
};
let specReporter = new SpecReporter( {
    spec: {
        displayStacktrace: true
    },
    summary: {
        displayDuration: false
    }
} );

jasmine.getEnv().clearReporters();
jasmine.getEnv().addReporter( myReporter );
