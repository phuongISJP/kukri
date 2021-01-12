import { Injectable } from '@angular/core';
import { CommonService } from './common.service';
import { GoogleChartConstants } from './google-chart-constants';


declare var google: any;
declare var require: any

@Injectable()
export class GoogleChartService {
    googleServicePromise: any;
    googlePromise: any;
    visualizePromise: any;
    wrapperPromise: any;

    constructor( private commonService: CommonService ) {
        let config = require( './angular-google-chart.config.json' );

        let _this = this;
        let loaderPromise = commonService.loadFile( GoogleChartConstants.GOOGLE_CHART_LOADER_URL );
        loaderPromise.then( function() {
            google.charts.load( 'current', {
                callback: function() {
                },
                packages: config.packages,
                "mapsApiKey": config.mapsApiKey
            } );
        } );
        _this.googleServicePromise = new Promise( function( resolve, reject ) {
            _this.googlePromise = commonService.isLoaded( 'google', undefined );
            _this.googlePromise.then( function() {
            } );
            _this.visualizePromise = commonService.isLoaded( 'google.visualization', undefined );
            _this.wrapperPromise = commonService.isLoaded( 'google.visualization.ChartWrapper', undefined );
            resolve( {
                google: _this.googlePromise,
                visualization: _this.visualizePromise,
                chartWrapper: _this.wrapperPromise
            } );
        } );



    }

    getGoogle() {
        return this.googlePromise;
    }

    getVisualization() {
        return this.visualizePromise;
    }

    getChartWrapper() {
        return this.wrapperPromise;
    }
    loadGoogleChartLibrary() {

    }
    loadLibrary() {
        return this.googleServicePromise;
    }
}