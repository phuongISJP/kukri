import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx';

@Injectable()
export class ExternalFileReaderService {
    constructor( private http: Http ) {
    }

    read( path: string ): Observable<string> {
        return this.http.get( path )
            .map(( response: Response ) => response.text() )
            .catch( error => Observable.throw( error ) );
    }
}