import { ErrorHandler, Injectable, Injector, isDevMode } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService, LocalizationService, LocalStorageService } from './';
import {
    appReloadingMessage,
    errorMessageField,
    localStorageName
} from '../../constants';
import { CustomError } from '../../models';

@Injectable()
export class CustomErrorHandler implements ErrorHandler {
    private apiService: ApiService;
    private localStorageService: LocalStorageService;
    private localizationService: LocalizationService;

    constructor( private injector: Injector ) { }

    /**
     * Handle error for different modes
     * 
     * @param {Error} error
     * @return {void}
     */
    handleError( error: Error ): void {

        if ( isDevMode() || !error || !error.stack ) {
            return;
        }
        
        this.localStorageService = this.injector.get( LocalStorageService );
        this.apiService = this.injector.get( ApiService );
        this.localizationService = this.injector.get( LocalizationService );

        let errorMessage: string = this.generateErrorMessage( error );
        let logApiResource: Observable<number> = this.logError( errorMessage ).finally(
            () => {
                let isAppRunning: boolean = this.localStorageService.getBooleanItem( localStorageName.isAppRunning );
                if ( isAppRunning ) {
                    this.localStorageService.setBooleanItem( localStorageName.isAppRunning, false );
                    alert( this.localizationService.localize( appReloadingMessage ) );
                    //this.reloadApp();
                }
            }
        );

        setTimeout( () => logApiResource.subscribe(
            () => {
                console.log( "saved log" );
            },
            error => {
                console.log( "Log could not be saved" );
                this.backupErrorLogToStorage(errorMessage);
            }
        ) );
    }



    private generateErrorMessage( error: Error ): string {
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

    private logError( errorMessage: string ): Observable<number> {
        let customError: CustomError = new CustomError( errorMessage );
        return this.apiService.postDataAndGetResponseStatus( '/v1/logs/frontend/error', customError );
    }

    private reloadApp(): void {
        window.location.replace( '' );
    }

    private getBackupErrorLog() {
        return this.localStorageService.getStringItem( errorMessageField.errorBackUpLog );
    }

    private backupErrorLogToStorage( message: string ) {
        this.localStorageService.setItem( errorMessageField.errorBackUpLog, message );
    }

    private cleanBackupStorageErrorLog() {
        this.localStorageService.setItem( errorMessageField.errorBackUpLog, '' );
    }
}
