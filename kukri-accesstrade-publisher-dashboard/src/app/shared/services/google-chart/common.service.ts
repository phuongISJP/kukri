import { Injectable } from '@angular/core';

@Injectable()
export class CommonService {
    constructor() {
    }

    isLoaded( component, interval ) {
        if ( !interval ) {
            interval = 1000;
        }
        return new Promise( resolve => {
            let isLoaded = this.checkLoad( component );

            if ( isLoaded ) {
                resolve( isLoaded );
            } else {
                let checkIntervalId = setInterval( () => {
                    isLoaded = this.checkLoad( component );
                    if ( isLoaded ) {
                        clearInterval( checkIntervalId );
                        resolve( isLoaded );
                    }
                }, interval );
            }
        } );
    }

    checkLoad( component ) {
        let isValidComponent;
        try {
            isValidComponent = eval( component );
            return isValidComponent;
        } catch ( exception ) {
        }
        return undefined;
    }

    loadFile( filePath ) {
        return new Promise<void>( resolve => {
            var head = document.getElementsByTagName( 'head' )[0];
            var script = document.createElement( 'script' );
            script.type = 'text/javascript';
            script.src = filePath;

            function onComplete() {
                resolve();
            }
            script.onload = onComplete;

            head.appendChild( script );
        } );

    }
}