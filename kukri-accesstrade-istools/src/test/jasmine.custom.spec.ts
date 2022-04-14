jasmine.getEnv().addReporter( {
    specStarted: function ( result ) {
        console.log( "Executing: " + result.fullName );
    }
} );