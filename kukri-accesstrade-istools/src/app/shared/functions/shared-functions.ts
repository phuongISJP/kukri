import { Injectable } from '@angular/core';
import { AlertsService } from "../services";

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
    };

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
            message = "Something went wrong!";
            this.alertService.showError( message );
        }
    };

    /**
     * Returns encoded string.
     * @param {string} str - the string to encode
     * @return encoded string
     */
    public encodeURIComponent( str: string ): string {
        return encodeURIComponent( str ).replace( /[- _.!~*'()]/g, function( c ) {
            return '%' + c.charCodeAt( 0 ).toString( 16 );
        });
    }
}
