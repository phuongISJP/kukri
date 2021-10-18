import { isDevMode, ErrorHandler, Injectable, Injector } from '@angular/core';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ApiService, LocalStorageService, LocalizationService } from './';
import { errorMessageField, localStorageName, appReloadingMessage } from '../../constants';
import { CustomError } from '../../models';

@Injectable()
export class CustomErrorHandlerService implements ErrorHandler {

    constructor( private apiService: ApiService, private localStorageService: LocalStorageService,
            private localizationService: LocalizationService ) { }

    /**
     * Handle error for different modes
     * 
     * @param {Error} error
     * @return {void}
     */
    handleError( error: Error ): void {
        if ( this.isDevMode() || !error || !error.stack ) {
            return;
        }

        let errorMessage: string = this.generateErrorMessage( error );

        setTimeout(() => this.generateLogApiResource(errorMessage).subscribe(() => { } ) );
    }

    generateErrorMessage( error: Error ): string {
        let messages: string[] = [];

        messages.push( errorMessageField.title );
        messages.push( error.stack );
        messages.push( `${errorMessageField.location}: ${window.location.href}` );
        messages.push( `${errorMessageField.localstorage}:` );
        for ( let i: number = 0; i < this.localStorageService.getLength(); i++ ) {
            let key: string = this.localStorageService.getKey( i );
            if ( key ) {
                messages.push( `\t${key}: ${this.localStorageService.getStringItem( key )}` );
            }
        }

        return messages.join( "\n" );
    }

    generateLogApiResource(errorMessage: string): Observable<number> {
        return this.logError( errorMessage ).pipe(
            finalize(() => {
                let isAppRunning: boolean = this.localStorageService.getBooleanItem( localStorageName.isAppRunning );
                if ( isAppRunning ) {
                    this.localStorageService.setBooleanItem( localStorageName.isAppRunning, false );
                    this.alert( this.localizationService.localize( appReloadingMessage ) );
                    this.reloadApp();
                }
            })
        );
    }
    
    /**
     * Visible for testing
     */
    isDevMode(): boolean {
        return isDevMode();
    }

    /**
     * Visible for testing
     */
    alert(message: any): void {
        alert(message);
    }

    /**
     * Visible for testing
     */
    reloadApp(): void {
        window.location.replace( '' );
    }

    private logError( errorMessage: string ): Observable<number> {
        let customError: CustomError = new CustomError( errorMessage );
        return this.apiService.postDataAndGetResponseStatus( '/v2/logs/frontend/error', customError );
    }
}
