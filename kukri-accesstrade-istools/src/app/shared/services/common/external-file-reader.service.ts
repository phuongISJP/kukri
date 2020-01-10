import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ExternalFileReaderService {
    constructor( private http: HttpClient ) {
    }

    read( path: string ): Observable<String> {
        return this.http.get( path, { responseType: "text" } ).pipe(
            catchError( error => throwError( error ) )
        );
    }
}