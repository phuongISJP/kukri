import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ExternalFileReaderService {
    constructor( private http: HttpClient ) {
    }

    read( path: string ): Observable<any> {
        return this.http.get( path ).pipe(
            map( (response: HttpResponse<string> ) => response.body ),
            catchError( error => throwError( error ) )
        );
    }
}