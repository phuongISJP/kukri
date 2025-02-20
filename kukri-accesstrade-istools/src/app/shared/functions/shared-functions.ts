import {
    MatSnackBar,
    MatSnackBarHorizontalPosition,
    MatSnackBarVerticalPosition
} from '@angular/material/snack-bar';
import { Inject, Injectable } from '@angular/core';

@Injectable()
export class SharedFunctions {
    constructor(
        @Inject(String) public horizontalPosition: MatSnackBarHorizontalPosition = 'center',
        @Inject(String) public verticalPosition: MatSnackBarVerticalPosition = 'top',
        public snackBar: MatSnackBar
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
    public processError = ( error: any, duration: number = 0, alertClass: string[] = [], action: string = "" ) => {
        let message = "";
        if ( duration === 0 ) {
            duration = undefined;
        }
        let alertConfig = {
            duration: duration * 1000,
            horizontalPosition: this.horizontalPosition,
            verticalPosition: this.verticalPosition,
            panelClass: ["alert-danger"].concat( alertClass )
        };
        if ( error.error && error.error.statusCode ) {
            message = error.error.errorMessage;
            this.snackBar.open( message, action, alertConfig );
        }
        if ( !error.error || error.status === 0 ) {
            message = "Something went wrong!";
            this.snackBar.open( message, action, alertConfig );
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
