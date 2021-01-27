import { Injectable } from '@angular/core';
import { env } from 'src/environments/environment';
import { DecisionTreeConstants } from '../../constants/google-charts/decision-tree';

declare var google: any;

@Injectable()
export class DecisionTreeService {
    googleServicePromise: any;
    wrapperPromise: any;

    constructor( ) {
        this.loadUrl( DecisionTreeConstants.GOOGLE_CHART_LOADER_URL, () => {
            google.charts.load( 'current', {
                packages: ["wordtree"],
                "mapsApiKey": env.googleChartApiKey
            } );
        } );
        this.googleServicePromise = new Promise( resolve => {
            this.wrapperPromise = this.isLoaded( 'google.visualization.ChartWrapper', undefined );
            resolve( {
                chartWrapper: this.wrapperPromise
            } );
        } );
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
            console.log( 'Decision Tree Service check load failed: ' + exception );
        }
        return undefined;
    }

    loadUrl( filePath, next ) {
        let head = document.getElementsByTagName( 'head' )[0];
        let script = document.createElement( 'script' );
        script.type = 'text/javascript';
        script.src = filePath;

        function onComplete() {
            next();
        }
        script.onload = onComplete;
        head.appendChild( script );
    }

    getChartWrapper() {
        return this.wrapperPromise;
    }
}