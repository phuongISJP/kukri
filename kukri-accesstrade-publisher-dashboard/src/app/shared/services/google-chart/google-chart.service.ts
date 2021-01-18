import { Injectable } from '@angular/core';
import { GoogleChartConstants } from './google-chart-constants';
import { CommonService } from './common.service';
import { env } from 'src/environments/environment';

declare var google: any;
declare var require: any

@Injectable()
export class GoogleChartService {
    googleServicePromise: any;
    googlePromise: any;
    visualizePromise: any;
    wrapperPromise: any;

    constructor( private commonService: CommonService ) {
        let config = require( './google-chart.config.json' );
        let loaderPromise = commonService.loadFile( GoogleChartConstants.GOOGLE_CHART_LOADER_URL );
        loaderPromise.then( () => {
            google.charts.load( 'current', {
                callback: () => {
                },
                packages: config.packages,
                "mapsApiKey": env.googleChartApiKey
            } );
        } );
        this.googleServicePromise = new Promise( resolve => {
            this.googlePromise = commonService.isLoaded( 'google', undefined );
            this.visualizePromise = commonService.isLoaded( 'google.visualization', undefined );
            this.wrapperPromise = commonService.isLoaded( 'google.visualization.ChartWrapper', undefined );
            resolve( {
                google: this.googlePromise,
                visualization: this.visualizePromise,
                chartWrapper: this.wrapperPromise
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
}