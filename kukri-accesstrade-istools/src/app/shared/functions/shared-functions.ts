import { AlertsService } from '../services';
import { Injectable } from '@angular/core';
import { Settings } from '../models';

@Injectable()
export class SharedFunctions {
    constructor(
        public alertService: AlertsService,
    ) {}

    /**
     * Function to transform a string to Title Case
     * @param {string} text - The string to transform
     * @returns {string} - The transformed string
     */
    public transformTextToTitleCase = ( text: string ): string => {
        return text.charAt( 0 ).toUpperCase() + text.substr( 1 ).toLowerCase();
    }

    /**
     * Function to show error message from response
     * @param {error} error - Error object from response, if not exist, show default message
     * @param {number} duration - The length of time in seconds to wait before automatically dismissing the popup, set 0 to disable auto close
     * @param {string[]} alertClass - Class of popup
     * @param {string} action - Button name for action of popup
     * @return {string} - Error message
     * */
    public processError = ( error: any) => {
        let message = "";
        if ( error.error && error.error.statusCode ) {
            message = error.error.errorMessage;
            this.alertService.showError( message );
        }
        if ( !error.error || error.status === 0 ) {
            message = 'Something went wrong!';
            this.alertService.showError( message );
        }
    }

    transformTextToNumberList = (text: string): number[] => {
        if (!text) { return []; }
        return Array.from(new Set(text.split('\n').map(Number).filter(Boolean).filter(value => value > 0)));
    }

    splitArrayIntoChunks = <T>(array: T[], chunkSize: number = 10): T[][] => {
        const itemGroups: T[][] = [];
        if (array && array.length > 0) {
            array.forEach((item, index) => {
                const pageIndex = Math.floor(index / chunkSize);
                if (!itemGroups[pageIndex]) {
                    itemGroups[pageIndex] = [];
                }
                itemGroups[pageIndex].push(item);
            });
        }
        return itemGroups;
    };

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    public encodeURIComponent( str: string ): string {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, ( c ) => {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        } );
    }

    sortingBonusSettings(settings: Settings[]): Settings[] {
        if (settings.length === 0) { return settings; }

        settings.forEach(setting => {
            Object.keys(setting).forEach(key => {
                setting[key] = Number(setting[key]);
            });
            if (setting.lessThan === 0) { setting.lessThan = null; }
        });

        return settings.sort((a, b) => a.greaterThanEqual - b.greaterThanEqual);
    }

    /**
     * Returns file size in human readable format.
     *
     * @param bytes
     * @param decimals
     * @return string
     */

    public formatBytes( bytes: number, decimals = 2 ): string {
        if ( bytes === 0 ) {
            return '0 Bytes';
        }

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor( Math.log( bytes ) / Math.log( k ) );

        return parseFloat( (bytes / Math.pow( k, i )).toFixed( dm ) ) + ' ' + sizes[i];
    }
}
