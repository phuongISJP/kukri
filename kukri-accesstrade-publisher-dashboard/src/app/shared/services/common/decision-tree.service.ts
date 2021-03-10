import { Injectable } from '@angular/core';
import { env } from 'src/environments/environment';
import { DecisionTreeConstants } from '../../constants/google-charts/decision-tree';
import { ApiService, MomentService } from '../common';
import { Observable } from 'rxjs';
import {
    apiParamSeparator
} from '../../constants';
import {
    AiOptimizerConditions
} from '../../models';

declare var google: any;

@Injectable()
export class DecisionTreeService {
    googleServicePromise: any;
    wrapperPromise: any;

    constructor( private apiService: ApiService,
        private momentService: MomentService ) {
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
            //Skip error when load file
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

    get( publisherId: number, siteId: number, conditions: AiOptimizerConditions, zoneId: string ): Observable<any> {
        let parameters: string[] = [
            `publisherId=${publisherId}`,
            `siteId=${siteId}`,
            `fromDate=` + this.createDateParameterForDays( conditions.fromDate, zoneId ),
            `toDate=` + this.createDateParameterForDays( conditions.toDate, zoneId, 1 ),
            `kpiType=` + conditions.selectedKpiBase];

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/sites/decision-tree?${parameters.join( apiParamSeparator )}` );
    }

    /**
     * Returns date parameter for day.
     * @param {string} date - the raw date.
     * @param {string} zoneId of publisher's country.
     * @param {number} numberOfDays - number of days need to be added.
     * @return encoded date with timezone
     */
    createDateParameterForDays( date: string, zoneId: string, numberOfDays: number = 0 ) {
        const dateTime = this.momentService.addDaysWithTimezone( date, zoneId, numberOfDays );
        return this.encodeURIComponent( dateTime.format() );
    }

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    encodeURIComponent( str: string ) {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function ( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }
}